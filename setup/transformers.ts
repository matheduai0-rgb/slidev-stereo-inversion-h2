// Wraps every citation of a numbered result (Teorema 4.16, Prop. 4.14, Lemma 4.8, …) in
// <ThmRef r="…">…</ThmRef>, which links to the stating slide and shows a hover preview.
// Skipped: code fences, math, HTML tags, heading lines, labels with no statement in the deck,
// and citations on the slide that states the result itself.
import { defineTransformersSetup } from '@slidev/types'
import type { MarkdownTransformContext } from '@slidev/types'
import { findStatements, KINDS, normaliseKind } from './thm-registry'

const CITE = new RegExp(`(?<![\\w-])(${[...KINDS, 'Prop\\.'].join('|')})(\\s+)(\\d+\\.\\d+)(?![\\d.]*\\d)`, 'g')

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

  for (const m of src.matchAll(CITE)) {
    const start = m.index!
    const end = start + m[0].length
    const label = `${normaliseKind(m[1])} ${m[3]}`
    const st = statements[label]
    if (!st || st.no === here || blocked(start, end)) continue
    ctx.s.overwrite(start, end, `<ThmRef r="${label}">${m[0]}</ThmRef>`)
  }
}

export default defineTransformersSetup(() => ({
  pre: [linkCitations],
}))
