"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { track } from "@/lib/analytics"
import { usePathname } from "next/navigation"
import { startPostHog, type PostHogClient } from "@/lib/posthog"
import { pixelPageView, startPixels } from "@/lib/pixels"
import { errorLine, gapBucket } from "@/lib/visit"

// What the analytics SDKs can't see on their own, plus PostHog's start:
// 1. Whether a visitor came back, without depending on a cookie. One "Visit" event per tab sends how long since this
//    browser's last visit, in coarse buckets. The date stays in this browser (localStorage, like progress).
// 2. What broke. A script error or a rejected promise sends "Error" with the page and the first words of the message, at
//    most three a page, never a stack, never what someone typed. (PostHog also captures errors with their stack.)
// 3. PostHog, loaded once the page is idle (src/lib/posthog.ts), and the one question it may need to ask.

const SEEN = "leadersheet-seen"

let sent = 0
const seen = new Set<string>()
/** Report an error once per message, three at most per page load. Exported for the error boundaries. */
export function reportError(where: string, message: unknown) {
  const line = errorLine(message)
  if (sent >= 3 || seen.has(line)) return
  seen.add(line)
  sent++
  track("Error", { where, message: line, path: location.pathname })
}

/** After the page has loaded and gone quiet: nothing analytics does competes with a reader's first taps. */
function whenIdle(run: () => void) {
  const later = () => ("requestIdleCallback" in window ? requestIdleCallback(run, { timeout: 4000 }) : setTimeout(run, 1500))
  if (document.readyState === "complete") later()
  else addEventListener("load", later, { once: true })
}

export function Telemetry() {
  const [ask, setAsk] = React.useState<PostHogClient | null>(null)

  React.useEffect(() => {
    try {
      if (!sessionStorage.getItem(SEEN)) {
        sessionStorage.setItem(SEEN, "1")
        const now = Date.now()
        const last = Number(localStorage.getItem(SEEN)) || null
        localStorage.setItem(SEEN, String(now))
        track("Visit", { gap: gapBucket(last, now) })
      }
    } catch {
      // storage off (private mode, blocked): nothing to compare, so nothing to send
    }
    // Only our own code: an error thrown by a browser extension or another origin's script isn't ours to fix.
    const onError = (e: ErrorEvent) => {
      if (e.filename && !e.filename.startsWith(location.origin)) return
      reportError("script", e.error ?? e.message)
    }
    const onRejection = (e: PromiseRejectionEvent) => reportError("promise", e.reason)
    addEventListener("error", onError)
    addEventListener("unhandledrejection", onRejection)
    whenIdle(() => {
      startPostHog()
        .then((ph) => {
          // Asked only where the law asks (src/lib/posthog.ts), and only until they answer.
          if (ph && ph.config.cookieless_mode === "on_reject") {
            if (ph.get_explicit_consent_status() === "granted") startPixels()
            else if (ph.get_explicit_consent_status() === "pending") setAsk(ph)
          } else startPixels()
        })
        .catch(() => {})
    })
    return () => {
      removeEventListener("error", onError)
      removeEventListener("unhandledrejection", onRejection)
    }
  }, [])

  // A page change inside the app: GA4 and PostHog see history changes themselves; Meta's pixel needs telling.
  const path = usePathname()
  const shown = React.useRef(path)
  React.useEffect(() => {
    if (shown.current === path) return
    shown.current = path
    pixelPageView()
  }, [path])

  if (!ask) return null
  const answer = (yes: boolean) => {
    if (yes) {
      ask.opt_in_capturing()
      startPixels()
    } else ask.opt_out_capturing()
    track("Cookies answered", { allowed: yes })
    setAsk(null)
  }
  return (
    <section
      aria-label="Cookies"
      className="fixed inset-x-3 bottom-[calc(env(safe-area-inset-bottom)+68px)] z-50 mx-auto grid max-w-xl gap-3 rounded-2xl border border-border bg-card p-4 shadow-[0_8px_30px_rgb(0_0_0/0.12)] sm:p-5 lg:bottom-6 print:hidden"
    >
      <p className="text-base">Can we keep a cookie to see how the site gets used? It never names you.</p>
      <div className="flex gap-2">
        <Button onClick={() => answer(true)}>Allow</Button>
        <Button variant="outline" onClick={() => answer(false)}>
          No thanks
        </Button>
      </div>
    </section>
  )
}
