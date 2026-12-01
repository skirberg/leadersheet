"use client"

import Link from "next/link"
import * as React from "react"
import { Button } from "@/components/ui/button"
import { reportError } from "@/lib/telemetry"

// A page that throws keeps the header and footer and says so in the site's voice, instead of Next's bare
// "Application error". Progress lives in this browser and is untouched; trying again re-renders just this page.
export default function PageError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  React.useEffect(() => reportError("page", error), [error])
  return (
    <div className="page">
      <div className="span-head grid gap-5">
        <p className="label-mono">Error</p>
        <h1 className="text-5xl leading-none">This page broke. Your progress is safe.</h1>
        <div className="flex flex-wrap gap-3">
          <Button size="lg" onClick={reset}>
            Try again
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/">Home</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
