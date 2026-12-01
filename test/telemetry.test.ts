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
