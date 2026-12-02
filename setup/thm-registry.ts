// Registry of numbered results (Teorema, Proposisi, Lemma, Akibat, Definisi, Contoh).
// Used by setup/transformers.ts (to turn citations into <ThmRef> links) and by
// setup/vite-plugins.ts (to serve the statement HTML for the hover preview).
//
// A result's "statement" is the first line in deck order that STARTS with a bold label,
// e.g. `**Teorema 4.16 (Lee).** …`, preferring lines inside a `…-box` div. Table rows and
// list items (recaps) are ignored. The statement body is the enclosing `…-box` div, or the
// paragraph if the line is not inside a box. Results stated without such a label are
// mapped by hand in MANUAL below.
import katex from 'katex'
import MarkdownIt from 'markdown-it'

export const KINDS = ['Teorema', 'Proposisi', 'Lemma', 'Akibat', 'Definisi', 'Contoh'] as const

/** Label → a substring of the line that states it (first match in deck order). */
const MANUAL: Record<string, string> = {
  'Teorema 3.5': '**Catatan (dikutip tanpa bukti).**',
  'Proposisi Tukar Koefisien': '**Proposisi (Tukar Koefisien).**',
  'Contoh 4.1': '(Contoh 4.1, 4.2, 4.3 Lee)',
  'Contoh 4.2': '(Contoh 4.1, 4.2, 4.3 Lee)',
  'Contoh 4.3': '(Contoh 4.1, 4.2, 4.3 Lee)',
}

export interface SlideLike {
  index: number
  content: string
  source?: { filepath?: string }
}

export interface Statement {
  /** 1-based slide number */
  no: number
  /** box class of the statement (thm-box, def-box, …) or '' */
  box: string
  /** raw markdown of the statement body */
  body: string
  file: string
  line: number
}

export interface RegistryEntry {
  no: number
  box: string
  html: string
}

/** Normalise a kind as written in the text (`Prop.` → `Proposisi`). */
export function normaliseKind(kind: string): string {
  return kind === 'Prop.' ? 'Proposisi' : kind
}

/** A single capital letter used as a label (`Proposisi A`), not the start of a word. */
export const LETTER = '[A-Z](?![\\p{L}\\p{N}])'
const LABEL_LINE = new RegExp(`^\\*\\*(${KINDS.join('|')})\\s+(?:\\d+\\.\\d+|${LETTER})`, 'u')
// A number may inherit the kind before it (`Teorema 4.16 & 4.4`); a letter must follow
// its kind directly, so words such as "Hasil Peta Inversi" are never read as labels.
const KIND_NUM = new RegExp(`(?:(${KINDS.join('|')})\\s+)?(\\d+\\.\\d+)|(${KINDS.join('|')})\\s+(${LETTER})`, 'gu')

/** Labels named in the bold head of a statement line, before any '(' (so
 *  `**Akibat 3.12 (… Teorema 4.20 …)**` registers only Akibat 3.12). */
function headLabels(line: string): string[] {
  const head = line.slice(2).split('**')[0].split('(')[0]
  const out: string[] = []
  let kind = ''
  for (const m of head.matchAll(KIND_NUM)) {
    if (m[3]) {
      kind = m[3]
      out.push(`${kind} ${m[4]}`)
      continue
    }
    if (m[1]) kind = m[1]
    if (kind) out.push(`${kind} ${m[2]}`)
  }
  return out
}

interface Block { box: string; body: string; inBox: boolean }

/** The `…-box` div enclosing line `at`, or else the paragraph containing it. */
function enclosingBlock(lines: string[], at: number): Block {
  const stack: { line: number; box: string }[] = []
  for (let i = 0; i < at; i++) {
    const l = lines[i]
    for (const m of l.matchAll(/<div\b([^>]*)>|<\/div>/g)) {
      if (m[0].startsWith('</')) stack.pop()
      else {
        const cls = /class="([^"]*)"/.exec(m[1])?.[1] ?? ''
        const box = cls.split(/\s+/).find(c => c.endsWith('-box')) ?? ''
        stack.push({ line: i, box })
      }
    }
  }
  const open = stack[stack.length - 1]
  if (open?.box) {
    let depth = 0
    for (let i = open.line; i < lines.length; i++) {
      depth += (lines[i].match(/<div\b/g) ?? []).length
      depth -= (lines[i].match(/<\/div>/g) ?? []).length
      if (depth <= 0) {
        return { box: open.box, body: lines.slice(open.line + 1, i).join('\n'), inBox: true }
      }
    }
  }
  let s = at
  let e = at
  while (s > 0 && lines[s - 1].trim()) s--
  while (e < lines.length - 1 && lines[e + 1].trim()) e++
  return { box: '', body: lines.slice(s, e + 1).join('\n'), inBox: false }
}

/** Find the statement of every labelled result in the deck. */
export function findStatements(slides: SlideLike[]): Record<string, Statement> {
  const found: Record<string, Statement & { inBox: boolean }> = {}
  const consider = (label: string, slide: SlideLike, lines: string[], i: number) => {
    const blk = enclosingBlock(lines, i)
    const prev = found[label]
    if (prev && (prev.inBox || !blk.inBox)) return // first wins; a boxed one beats an unboxed one
    found[label] = {
      no: slide.index + 1,
      box: blk.box,
      body: blk.body,
      inBox: blk.inBox,
      file: slide.source?.filepath ?? '',
      line: i + 1,
    }
  }
  for (const slide of slides) {
    const lines = slide.content.split('\n')
    let fence = false
    lines.forEach((raw, i) => {
      const line = raw.trim()
      if (line.startsWith('```')) fence = !fence
      if (fence) return
      if (LABEL_LINE.test(line)) {
        for (const label of headLabels(line)) consider(label, slide, lines, i)
      }
      for (const [label, needle] of Object.entries(MANUAL)) {
        if (raw.includes(needle)) consider(label, slide, lines, i)
      }
    })
  }
  const out: Record<string, Statement> = {}
  for (const [k, { inBox: _inBox, ...v }] of Object.entries(found)) out[k] = v
  return out
}

// ---------- Markdown → HTML for the preview ----------

const md = new MarkdownIt({ html: true, linkify: false, typographer: false })

/** Render a statement body: math first (placeholders), then markdown, then put math back. */
export function renderStatement(body: string): string {
  const math: string[] = []
  const stash = (tex: string, display: boolean) => {
    math.push(katex.renderToString(tex, { displayMode: display, throwOnError: false, strict: 'ignore' }))
    return `@@M${math.length - 1}@@`
  }
  let src = body
    // Slidev-only attributes have no meaning in a static preview
    .replace(/\s(v-click|v-after|v-click-hide)(="[^"]*")?/g, '')
    .replace(/\$\$([\s\S]+?)\$\$/g, (_, t) => stash(t, true))
    .replace(/(?<![\\$])\$(?!\s)([^$\n]+?)(?<![\s\\])\$/g, (_, t) => stash(t, false))
  // drop a leading heading – the popover has its own header
  src = src.replace(/^\s*#{1,6} .*$/m, '')
  return md.render(src).replace(/@@M(\d+)@@/g, (_, n) => math[Number(n)])
}

export function buildRegistry(slides: SlideLike[]): Record<string, RegistryEntry> {
  const out: Record<string, RegistryEntry> = {}
  for (const [label, st] of Object.entries(findStatements(slides))) {
    out[label] = { no: st.no, box: st.box, html: renderStatement(st.body) }
  }
  return out
}
