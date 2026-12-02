"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { startPostHog } from "@/lib/posthog"

/** Anyone, anywhere, can stop PostHog counting them on this browser; the choice stays in this browser. */
export function OptOut() {
  const [state, setState] = React.useState<"unknown" | "counted" | "stopped" | "off">("unknown")
  React.useEffect(() => {
    let live = true
    startPostHog()
      .then((ph) => {
        if (live) setState(!ph ? "off" : ph.has_opted_out_capturing() ? "stopped" : "counted")
      })
      .catch(() => live && setState("off"))
    return () => {
      live = false
    }
  }, [])
  const flip = async () => {
    const ph = await startPostHog()
    if (!ph) return
    if (state === "stopped") {
      ph.opt_in_capturing()
      setState("counted")
    } else {
      ph.opt_out_capturing()
      setState("stopped")
    }
  }
  if (state === "unknown" || state === "off") return <p className="text-base text-muted-foreground">Nothing is counted on this copy of the site.</p>
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button variant="outline" onClick={flip}>
        {state === "stopped" ? "Count me again" : "Stop counting me"}
      </Button>
      <p role="status" className="text-base text-muted-foreground">
        {state === "stopped" ? "Not counted on this browser." : "Counted on this browser."}
      </p>
    </div>
  )
}
