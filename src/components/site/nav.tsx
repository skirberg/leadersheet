"use client"

import Link from "next/link"
import { useSelectedLayoutSegment } from "next/navigation"
import { cn } from "@/lib/utils"
import { NAV, isActive } from "./nav-items"

/*
  The two parts of the header that need the browser: which section is on screen (the route segment that rendered; see
  isActive). The rest of the header is a server component. The phone tabs' indicator slides in CSS (a transform, timed
  by --dur-ui, still under reduced motion) instead of a Motion layout animation, so no page ships Motion for it.
*/
export function DesktopNav() {
  const segment = useSelectedLayoutSegment()
  return (
    <nav aria-label="Main" className="hidden h-full items-stretch lg:flex">
      {NAV.map((n) => {
        const on = isActive(segment, n.href)
        return (
          <Link
            key={n.href}
            href={n.href}
            aria-current={on ? "page" : undefined}
            className={cn("relative flex items-center px-3 text-sm text-muted-foreground transition-colors hover:text-foreground", on && "font-semibold text-foreground")}
          >
            {n.label}
          </Link>
        )
      })}
    </nav>
  )
}

export function BottomNav() {
  const segment = useSelectedLayoutSegment()
  const at = NAV.findIndex((n) => isActive(segment, n.href))
  return (
    <nav aria-label="Main" className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background pb-[env(safe-area-inset-bottom)] lg:hidden print:hidden">
      <ul className="relative grid grid-cols-5 px-2">
        {/* One bar for the whole row, moved under the tab that is on: 12 px in from each edge of its fifth of the row. */}
        {at >= 0 && (
          <span
            aria-hidden
            className="pointer-events-none absolute top-0 left-2 h-[2px] w-[calc((100%-1rem)/5)] px-3 transition-transform duration-(--dur-ui) ease-(--ease-draft) motion-reduce:transition-none"
            style={{ transform: `translateX(${at * 100}%)` }}
          >
            <span className="block h-full bg-foreground" />
          </span>
        )}
        {NAV.map((n) => {
          const on = isActive(segment, n.href)
          return (
            <li key={n.href}>
              <Link
                href={n.href}
                aria-current={on ? "page" : undefined}
                className={cn("relative flex h-14 flex-col items-center justify-center gap-1 text-[10.5px] text-muted-foreground", on && "font-semibold text-foreground")}
              >
                <n.icon className="size-[18px]" strokeWidth={on ? 2.2 : 1.8} />
                {n.label}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
