import { attachPostHog } from "@/lib/analytics"

// PostHog: every page view and page leave (time on page, scroll depth), every click (autocapture), rage and dead
// clicks, heatmaps, Web Vitals, script errors with their stack, and session replays. It loads from our own domain
// (/relay, rewritten to PostHog in vercel.json), so the CSP stays 'self' and ad blockers don't drop it, and only once
// the page is idle, so it adds nothing to the work a page does to start (Total Blocking Time).
//
// Visitors in Europe (any Europe/ time zone, plus Iceland, the Faroes, the Canaries, Madeira and the Azores: the EU,
// the EEA, the UK and Switzerland, and a few countries more) are counted without cookies from their first page and asked once; replays and cookies start only if they agree (cookieless_mode "on_reject"). Everyone else gets
// the full set. Anything a person types is masked in replays, and the parts that show names (the network map, the
// values mirror) carry the ph-no-capture class: replays show a blank box there and clicks there send no text.

export const POSTHOG_PATH = "/relay"

const CONSENT_ZONES = /^(Europe\/|Atlantic\/(Azores|Canary|Faroe|Faeroe|Madeira|Reykjavik)$|Arctic\/Longyearbyen$)/
/** Whether a visitor in this time zone is asked before cookies and replays start. */
export const needsConsent = (timeZone: string | undefined) => !!timeZone && CONSENT_ZONES.test(timeZone)

/** A link's #part can carry a name (a values mirror, a shared sheet): every URL PostHog records loses it. */
export const withoutHash = (v: unknown) => (typeof v === "string" && /^https?:\/\//.test(v) ? v.replace(/#.*$/, "") : v)
const URL_PROPS = ["$current_url", "$referrer", "$initial_current_url", "$initial_referrer", "url", "href"]

export type PostHogClient = typeof import("posthog-js").default

let started: Promise<PostHogClient | null> | null = null

/** Loads and starts PostHog once. Resolves to null without a project token (local builds, CI, previews). */
export function startPostHog(): Promise<PostHogClient | null> {
  started ??= (async () => {
    const token = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN
    if (!token) {
      if (process.env.NODE_ENV === "development")
        console.warn(
          "NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN is configured"
        )
      return null
    }
    const { default: posthog } = await import("posthog-js")
    const ask = needsConsent(Intl.DateTimeFormat().resolvedOptions().timeZone)
    posthog.init(token, {
      api_host: POSTHOG_PATH,
      ui_host: "https://us.posthog.com",
      defaults: "2026-08-30",
      person_profiles: "always",
      capture_exceptions: true,
      capture_dead_clicks: true,
      capture_heatmaps: true,
      ...(ask && { cookieless_mode: "on_reject" as const, opt_out_capturing_by_default: true }),
      session_recording: { maskAllInputs: true, blockClass: "ph-no-capture" },
      before_send: (event) => {
        if (!event) return event
        for (const bag of [event.properties, event.$set, event.$set_once])
          if (bag) for (const k of URL_PROPS) if (k in bag) bag[k] = withoutHash(bag[k])
        return event
      },
      // The site's URLs end in a slash, so Vercel redirects /relay/array/<token>/config to .../config/ before the
      // rewrite runs, and PostHog answers that with a 404 (no replays, no Web Vitals). A path with an extension is
      // never redirected: ask for config.json, and vercel.json maps it back to PostHog's /config.
      rewriteRequestPath: (url) => {
        if (/\/array\/[^/]+\/config$/.test(url.pathname)) url.pathname += ".json"
        return url
      },
      loaded: (ph) => attachPostHog(ph),
    })
    return posthog
  })()
  return started
}
