"use client"

import { track } from "@vercel/analytics"
import * as React from "react"
import { errorLine, gapBucket } from "@/lib/visit"

// Two things Vercel Web Analytics can't see on its own, both anonymous and cookie-free:
// 1. Whether a visitor came back. Its visitor count is a daily hash, so "returned within 7 days" (docs/PLAN.md, bet 1)
//    is invisible. One "Visit" event per tab sends how long since this browser's last visit, in coarse buckets. The date
//    stays in this browser (localStorage, like progress); only the bucket leaves it.
// 2. What broke. A script error or a rejected promise sends "Error" with the page and the first words of the message, at
//    most three a page, never a stack, never what someone typed.

const SEEN = "leadersheet-seen"

// track() drops an event when window.va doesn't exist yet, and <Analytics> creates it in its own effect, which can run
// after ours. This is the SDK's own queue (initQueue in @vercel/analytics): events wait in it until the script loads.
type Queue = { va?: (...a: unknown[]) => void; vaq?: unknown[][] }
function queue() {
  const w = window as unknown as Queue
  w.va ??= (...a: unknown[]) => void (w.vaq ??= []).push(a)
}

let sent = 0
const seen = new Set<string>()
/** Report an error once per message, three at most per page load. Exported for the error boundaries. */
export function reportError(where: string, message: unknown) {
  const line = errorLine(message)
  if (sent >= 3 || seen.has(line)) return
  seen.add(line)
  sent++
  queue()
  track("Error", { where, message: line, path: location.pathname })
}

export function Telemetry() {
  React.useEffect(() => {
    try {
      if (!sessionStorage.getItem(SEEN)) {
        sessionStorage.setItem(SEEN, "1")
        const now = Date.now()
        const last = Number(localStorage.getItem(SEEN)) || null
        localStorage.setItem(SEEN, String(now))
        queue()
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
    return () => {
      removeEventListener("error", onError)
      removeEventListener("unhandledrejection", onRejection)
    }
  }, [])
  return null
}
