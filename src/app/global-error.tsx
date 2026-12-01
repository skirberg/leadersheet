"use client"

import * as React from "react"
import "./globals.css"
import { reportError } from "@/lib/telemetry"

// The last line: the root layout itself threw, so nothing else (header, theme, fonts) can be trusted to render.
export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  React.useEffect(() => reportError("layout", error), [error])
  return (
    <html lang="en">
      <body className="flex min-h-dvh flex-col">
        <main id="main" className="flex-1">
          <div className="page">
            <div className="span-head grid gap-5 py-16">
              <p className="label-mono">Error</p>
              <h1 className="text-5xl leading-none">Leadersheet broke. Your progress is safe.</h1>
              <div className="flex flex-wrap gap-3">
                <button type="button" className="min-h-11 rounded-full bg-primary px-6 text-primary-foreground" onClick={reset}>
                  Try again
                </button>
                {/* a full reload, not a client route change: the layout that routes is what broke */}
                {/* oxlint-disable-next-line nextjs/no-html-link-for-pages */}
                <a className="inline-flex min-h-11 items-center rounded-full border px-6" href="/">
                  Home
                </a>
              </div>
            </div>
          </div>
        </main>
      </body>
    </html>
  )
}
