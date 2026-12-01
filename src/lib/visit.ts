// Pure helpers for src/lib/telemetry.tsx, kept apart so `npm test` can check them without React or a browser.

const DAY = 86_400_000

/** How long since the last visit, as a bucket: never more precise than the question it answers. */
export function gapBucket(last: number | null, now: number): string {
  if (last === null || !Number.isFinite(last) || last > now) return "new"
  const days = Math.floor(now / DAY) - Math.floor(last / DAY)
  if (days === 0) return "same day"
  if (days === 1) return "next day"
  if (days <= 7) return "2-7 days"
  if (days <= 30) return "8-30 days"
  return "31+ days"
}

/** The first words of an error message, with anything that looks like a number, an address or an id taken out. */
export function errorLine(message: unknown): string {
  const s = String(message instanceof Error ? message.message : message ?? "unknown")
  return s
    .replace(/https?:\/\/\S+/g, "<url>")
    .replace(/\b[\w.+-]+@[\w-]+\.[\w.]+\b/g, "<email>")
    .replace(/\d+/g, "#")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 100)
}
