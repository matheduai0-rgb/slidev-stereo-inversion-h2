// Wraps every citation of a numbered result (Teorema 4.16, Prop. 4.14, Lemma 4.8, …) in
// <ThmRef r="…">…</ThmRef>, which links to the stating slide and shows a hover preview.
// Also linked: lettered labels (Proposisi A), named labels from MANUAL (Proposisi Tukar
// Koefisien), and each number of a chain (Teorema 4.16 & 4.4, Contoh 4.1–4.3).
// Skipped: code fences, math, HTML tags, heading lines, labels with no statement in the deck,
// and citations on the slide that states the result itself.
import { defineTransformersSetup } from '@slidev/types'
import type { MarkdownTransformContext } from '@slidev/types'
import { findStatements, KINDS, LETTER, normaliseKind } from './thm-registry'

const NUM = '\\d+\\.\\d+(?![\\d.]*\\d)'
const SEP = '\\s*(?:,|&|dan|atau|–|-)\\s*'
// kind, first number or letter, then an optional chain of further numbers
const CITE = new RegExp(
  `(?<![\\w-])(${[...KINDS, 'Prop\\.'].join('|')})\\s+(${NUM}|${LETTER})((?:${SEP}${NUM})*)`,
  'gu',
)
const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

/** [start, end) ranges of the slide source where links must not be inserted. */
function protectedRanges(src: string): [number, number][] {
  const out: [number, number][] = []
  const add = (re: RegExp) => {
    for (const m of src.matchAll(re)) out.push([m.index!, m.index! + m[0].length])
  }
  add(/^(`{3,}|~{3,})[\s\S]*?^\1/gm) // fenced code
  add(/`[^`\n]+`/g) // inline code
  add(/\$\$[\s\S]+?\$\$/g) // display math
  add(/(?<![\\$])\$(?!\s)[^$\n]+?(?<![\s\\])\$/g) // inline math
  add(/<[A-Za-z/][^>]*>/g) // HTML / component tags (attributes)
  add(/<!--[\s\S]*?-->/g) // comments
  add(/^#{1,6} .*$/gm) // headings → slide titles / TOC
  return out
}

function linkCitations(ctx: MarkdownTransformContext) {
  const statements = findStatements(ctx.options.data.slides)
  const here = ctx.slide.index + 1
  const src = ctx.s.original
  const guard = protectedRanges(src)
  const blocked = (a: number, b: number) => guard.some(([s, e]) => a < e && b > s)
  const link = (start: number, end: number, label: string) => {
    const st = statements[label]
    if (!st || st.no === here || blocked(start, end)) return
    ctx.s.overwrite(start, end, `<ThmRef r="${label}">${src.slice(start, end)}</ThmRef>`)
  }

  for (const m of src.matchAll(CITE)) {
    const kind = normaliseKind(m[1])
    const start = m.index!
    const firstEnd = start + m[0].length - m[3].length
    link(start, firstEnd, `${kind} ${m[2]}`)
    // further numbers of a chain: link the number only, keep the separators as text
    for (const n of m[3].matchAll(/\d+\.\d+/g)) {
      const a = firstEnd + n.index!
      link(a, a + n[0].length, `${kind} ${n[0]}`)
    }
  }

  // named labels (keys that are neither `X.Y` nor a single letter), cited verbatim
  for (const label of Object.keys(statements)) {
    if (new RegExp(`\\s(?:\\d+\\.\\d+|${LETTER})$`, 'u').test(label)) continue
    for (const m of src.matchAll(new RegExp(`(?<![\\w-])${escape(label)}(?![\\w])`, 'g')))
      link(m.index!, m.index! + m[0].length, label)
  }
}

export default defineTransformersSetup(() => ({
  pre: [linkCitations],
}))
