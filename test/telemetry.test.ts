// The return and error events (src/lib/telemetry.tsx) send buckets and scrubbed lines, never anything that names a
// person or pins a visit to a time.
import { test } from "node:test"
import assert from "node:assert/strict"
import { errorLine, gapBucket } from "../src/lib/visit.ts"

const D = 86_400_000
const now = Date.UTC(2026, 11, 1, 15)

test("the gap since the last visit comes back as a coarse bucket", () => {
  assert.equal(gapBucket(null, now), "new")
  assert.equal(gapBucket(now + D, now), "new", "a clock that moved backwards is not a return")
  assert.equal(gapBucket(now - 60_000, now), "same day")
  assert.equal(gapBucket(now - D, now), "next day")
  assert.equal(gapBucket(now - 7 * D, now), "2-7 days")
  assert.equal(gapBucket(now - 8 * D, now), "8-30 days")
  assert.equal(gapBucket(now - 90 * D, now), "31+ days")
})

test("error lines carry no addresses, emails or numbers, and stay short", () => {
  const line = errorLine(new Error("Failed to fetch https://leadersheet.io/x?id=123 for a@b.co after 3000 ms"))
  assert.equal(line, "Failed to fetch <url> for <email> after # ms")
  assert.ok(errorLine("x".repeat(500)).length <= 100)
  assert.equal(errorLine(undefined), "unknown")
})

test("the cookie question goes to the EU, the EEA, the UK and Switzerland, and nowhere else", async () => {
  const { needsConsent } = await import("../src/lib/posthog.ts")
  for (const tz of ["Europe/Berlin", "Europe/London", "Europe/Zurich", "Atlantic/Reykjavik", "Atlantic/Canary", "Europe/Dublin"]) assert.ok(needsConsent(tz), tz)
  for (const tz of ["America/New_York", "Asia/Dubai", "Australia/Sydney", "Atlantic/Bermuda", "UTC", undefined]) assert.ok(!needsConsent(tz), String(tz))
})

test("every URL PostHog records loses its # part, where a name can travel", async () => {
  const { withoutHash } = await import("../src/lib/posthog.ts")
  assert.equal(withoutHash("https://leadersheet.io/play/values/#n=Sam&v=1"), "https://leadersheet.io/play/values/")
  assert.equal(withoutHash("https://leadersheet.io/learn/"), "https://leadersheet.io/learn/")
  assert.equal(withoutHash("#n=Sam"), "#n=Sam", "only full URLs are touched")
  assert.equal(withoutHash(42), 42)
})

test("shared links say they were shared, and what, and keep their #data at the end", async () => {
  const { shareLink, campaignOf } = await import("../src/lib/share-link.ts")
  assert.equal(shareLink("/today/", "https://leadersheet.io"), "https://leadersheet.io/today/?utm_source=share&utm_campaign=today")
  assert.equal(shareLink("/play/mirror/#v=abcde&n=Sam", "https://leadersheet.io"), "https://leadersheet.io/play/mirror/?utm_source=share&utm_campaign=mirror#v=abcde&n=Sam")
  assert.equal(campaignOf("/play/results/culture/caring/"), "culture-result")
  assert.equal(campaignOf("/play/bias/"), "bias")
  assert.equal(campaignOf("/sheet/#c=1"), "sheet")
})
