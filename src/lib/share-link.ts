// Every link the site hands out for sharing carries utm_source=share and what was shared (utm_campaign), so a friend
// who opens it from a chat app (no referrer) is counted as a share, by page and by kind, in Vercel and PostHog alike.
// The tag goes before any #part, which is where a sheet or a mirror carries its data, so those links still open.

/** What a shared path is, for utm_campaign: today, bias, culture-result, sheet, mirror. */
export function campaignOf(path: string) {
  const s = path.split("#")[0].split("/").filter(Boolean)
  if (s[0] === "play" && s[1] === "results" && s[2]) return `${s[2]}-result`
  if (s[0] === "play" && s[1]) return s[1]
  return s[0] ?? "home"
}

/** An absolute link to share: origin + path, tagged, with the #part kept at the end. */
export function shareLink(path: string, origin = typeof location === "undefined" ? "https://leadersheet.io" : location.origin) {
  const [base, hash = ""] = path.split(/(?=#)/)
  const url = new URL(base, origin)
  url.searchParams.set("utm_source", "share")
  url.searchParams.set("utm_campaign", campaignOf(base))
  return url.toString() + hash
}
