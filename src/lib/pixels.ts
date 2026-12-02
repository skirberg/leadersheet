// Google Analytics 4 and the Meta Pixel, for when Leadersheet runs ads or wants Google's and Meta's own reports. Each
// stays off until its ID is set in Vercel (NEXT_PUBLIC_GA_MEASUREMENT_ID, NEXT_PUBLIC_META_PIXEL_ID), and each loads
// only where PostHog may set cookies: right away outside Europe, after "Allow" in Europe
// (src/lib/posthog.ts, src/lib/telemetry.tsx). Their hosts are in the CSP in vercel.json.

import type { EventProps } from "@/lib/analytics"

type Gtag = (...args: unknown[]) => void
type Fbq = ((...args: unknown[]) => void) & {
  queue?: unknown[]
  loaded?: boolean
  version?: string
  push?: unknown
  callMethod?: (...args: unknown[]) => void
}
type PixelWindow = { dataLayer?: unknown[]; gtag?: Gtag; fbq?: Fbq; _fbq?: Fbq }

const GA = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID
const META = process.env.NEXT_PUBLIC_META_PIXEL_ID
let on = false

function script(src: string) {
  const s = document.createElement("script")
  s.async = true
  s.src = src
  document.head.appendChild(s)
}

/** Loads whichever pixels have an ID. Safe to call more than once. */
export function startPixels() {
  if (on || typeof window === "undefined" || (!GA && !META)) return
  on = true
  const w = window as unknown as PixelWindow
  if (GA && /^G-[A-Z0-9]+$/.test(GA)) {
    w.dataLayer ??= []
    // Google's snippet pushes the arguments object itself; gtag.js reads it by position
    w.gtag = function gtag() {
      // oxlint-disable-next-line prefer-rest-params
      w.dataLayer!.push(arguments)
    }
    w.gtag("js", new Date())
    w.gtag("config", GA)
    script(`https://www.googletagmanager.com/gtag/js?id=${GA}`)
  }
  if (META && /^\d+$/.test(META)) {
    // Meta's own snippet: calls queue until fbevents.js loads and sets callMethod, then go straight through.
    const fbq = ((...args: unknown[]) => {
      if (fbq.callMethod) fbq.callMethod(...args)
      else fbq.queue!.push(args)
    }) as Fbq
    fbq.queue = []
    fbq.push = fbq
    fbq.loaded = true
    fbq.version = "2.0"
    w.fbq = w._fbq = fbq
    script("https://connect.facebook.net/en_US/fbevents.js")
    fbq("init", META)
    fbq("track", "PageView")
  }
}

/** A page change inside the app (GA4 sees history changes itself; Meta needs telling). */
export function pixelPageView() {
  if (on) (window as unknown as PixelWindow).fbq?.("track", "PageView")
}

/** Every custom event the site sends (src/lib/analytics.ts) goes to the pixels too, once they are on. */
export function pixelEvent(event: string, props?: EventProps) {
  if (!on) return
  const w = window as unknown as PixelWindow
  w.gtag?.("event", event.toLowerCase().replaceAll(" ", "_"), props ?? {})
  w.fbq?.("trackCustom", event.replaceAll(" ", ""), props ?? {})
}
