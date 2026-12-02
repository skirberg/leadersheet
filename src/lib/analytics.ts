import { track as vercelTrack } from "@vercel/analytics"
import { pixelEvent } from "@/lib/pixels"

// One call sends an event everywhere we count: Vercel Web Analytics (cookieless, every visitor), PostHog (funnels,
// retention, heatmaps, replays; src/lib/posthog.ts) and, once their IDs are set, GA4 and the Meta Pixel
// (src/lib/pixels.ts). Every event the site sends is listed under "What we count" in docs/PLAN.md, and
// test/surfaces.test.ts fails if one isn't.

export type EventProps = Record<string, string | number | boolean | null>
type Sink = { capture: (event: string, props?: EventProps) => unknown }

// track() drops an event when window.va doesn't exist yet, and <Analytics> creates it in its own effect, which can run
// after ours. This is the SDK's own queue (initQueue in @vercel/analytics): events wait in it until the script loads.
type VercelQueue = { va?: (...a: unknown[]) => void; vaq?: unknown[][] }
function vercelQueue() {
  const w = window as unknown as VercelQueue
  w.va ??= (...a: unknown[]) => void (w.vaq ??= []).push(a)
}

let posthog: Sink | null = null
// PostHog loads once the page is idle; what happens before that waits here (a page's first events, at most 50).
const waiting: [string, EventProps | undefined][] = []

export function track(event: string, props?: EventProps) {
  if (typeof window === "undefined") return
  vercelQueue()
  vercelTrack(event, props)
  if (posthog) posthog.capture(event, props)
  else if (waiting.length < 50) waiting.push([event, props])
  pixelEvent(event, props)
}

/** Called once PostHog has loaded: it gets the events that waited for it. */
export function attachPostHog(sink: Sink) {
  posthog = sink
  for (const [event, props] of waiting.splice(0)) sink.capture(event, props)
}
