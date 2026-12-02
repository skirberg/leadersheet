// Performance budget for the exported site: the JavaScript each page loads before it can be used, gzipped, the way a
// reader's phone receives it. Run after `npm run build`. A ratchet, not a target: the limits sit just above what the
// site ships today (2 December 2026: a 180 KB shared base, 292 KB for the heaviest page), so nothing grows by
// accident. Lower them when a change makes the site lighter; raising one is a decision to write down in the commit.
import { gzipSync } from "node:zlib"
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs"
import { join } from "node:path"

const KB = 1024
// The framework, the header, the footer and the command menu: what every page pays before its own code.
const BASE_LIMIT = 190 * KB
// Any one page: its base plus its model, games and case.
const PAGE_LIMIT = 305 * KB

if (!existsSync("out/index.html")) {
  console.error("No out/ folder: run `npm run build` first.")
  process.exit(1)
}

const pages: string[] = []
;(function walk(dir: string) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f)
    if (statSync(p).isDirectory()) {
      // _next holds the code itself; og/ holds share-card sources, pictures rather than pages (scripts/qa.ts)
      if (f !== "_next" && !(dir === "out" && f === "og")) walk(p)
    } else if (f === "index.html") pages.push(p)
  }
})("out")

const gz = new Map<string, number>()
const size = (src: string) => {
  if (!gz.has(src)) gz.set(src, gzipSync(readFileSync(join("out", src)), { level: 9 }).length)
  return gz.get(src)!
}
// Modern browsers skip a noModule script (Next's legacy polyfills), so it isn't part of what a reader downloads. A
// script the page preloads (a lesson's model, a game: next/dynamic) is, so it counts.
const scripts = (html: string) =>
  new Set([
    ...[...html.matchAll(/<script([^>]+)>/g)].filter((m) => !/\bnoModule\b/i.test(m[1])).map((m) => /src="(\/_next\/[^"]+\.js)"/.exec(m[1])?.[1]),
    ...[...html.matchAll(/<link([^>]+)>/g)].filter((m) => /rel="preload"/.test(m[1]) && /as="script"/.test(m[1])).map((m) => /href="(\/_next\/[^"]+\.js)"/.exec(m[1])?.[1]),
  ].filter((x): x is string => !!x))

const rows = pages.map((p) => {
  const s = scripts(readFileSync(p, "utf8"))
  return { page: p.slice(3).replace(/index\.html$/, "") || "/", bytes: [...s].reduce((a, x) => a + size(x), 0), s }
})
// The base is the code every page shares.
const shared = new Set(rows[0]?.s)
for (const r of rows) for (const x of shared) if (!r.s.has(x)) shared.delete(x)
const base = [...shared].reduce((a, x) => a + size(x), 0)
rows.sort((a, b) => b.bytes - a.bytes)

const kb = (n: number) => `${Math.round(n / KB)} KB`
console.log(`${rows.length} pages. Shared base ${kb(base)} (limit ${kb(BASE_LIMIT)}); heaviest ${rows[0].page} ${kb(rows[0].bytes)} (limit ${kb(PAGE_LIMIT)}).`)
const over = rows.filter((r) => r.bytes > PAGE_LIMIT)
const problems = [...(base > BASE_LIMIT ? [`shared base ${kb(base)} is over ${kb(BASE_LIMIT)}`] : []), ...over.map((r) => `${r.page} loads ${kb(r.bytes)} of JavaScript, over ${kb(PAGE_LIMIT)}`)]
if (problems.length) {
  console.log(problems.join("\n"))
  process.exit(1)
}
console.log("Within budget.")
