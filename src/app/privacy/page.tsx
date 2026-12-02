import type { Metadata } from "next"
import { BRAND } from "@/brand"
import { OptOut } from "@/components/site/opt-out"
import { shareCard } from "@/lib/seo"

export const metadata: Metadata = {
  title: "Privacy",
  description: `What ${BRAND.name} counts, what it keeps in your browser, and how to stop it.`,
  ...shareCard("/og/privacy.png"),
}

// Written from what the site runs (src/lib/analytics.ts, posthog.ts, pixels.ts, telemetry.tsx): the ad pixels'
// rows appear only in a build that has their IDs, so this page can't promise something the site doesn't do.
const GA = !!process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID
const META = !!process.env.NEXT_PUBLIC_META_PIXEL_ID

const ROWS: [string, string][] = [
  ["What we count", "Pages you open, what you tap, how far you scroll, how long you stay, errors and how fast pages load. Vercel Web Analytics counts every visit without cookies; PostHog counts the rest."],
  ["Replays", "PostHog records how a page gets used, so we can see what confuses people. Everything you type is masked, and the network map, the values mirror and your sheet are never recorded."],
  ["Cookies", "Outside Europe, PostHog keeps a first-party cookie to tell one visit from the next. In Europe nothing is stored until you say yes, and you are counted without cookies either way."],
  ["Your progress", "Lessons, scores and reviews live in this browser. There is no account and nothing to sign up for."],
  ["Never", "Your name, your email or anything you type. We don’t sell or share what we count."],
  [
    "Ads",
    GA || META
      ? `${[GA && "Google Analytics", META && "the Meta Pixel"].filter(Boolean).join(" and ")} run under the same cookie rule, to measure ads.`
      : "No ad pixels run.",
  ],
]

export default function PrivacyPage() {
  return (
    <div className="page">
      <header className="span-head grid justify-items-start gap-3">
        <h1 className="text-5xl leading-[1.05] sm:text-6xl">Privacy</h1>
        <p className="text-lg text-muted-foreground">What we count, and how to stop it.</p>
      </header>

      <section aria-labelledby="count-h" className="span-wide grid grid-cols-subgrid gap-y-4">
        <h2 id="count-h" className="span-rail text-2xl">
          The short version
        </h2>
        <dl className="span-main divide-y divide-border border-y border-border lg:max-w-cols-8">
          {ROWS.map(([k, v]) => (
            <div key={k} className="grid gap-1 py-3 cols-label">
              <dt className="font-semibold">{k}</dt>
              <dd className="text-base text-muted-foreground">{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="stop-h" className="span-wide grid grid-cols-subgrid gap-y-4">
        <h2 id="stop-h" className="span-rail text-2xl">
          Stop it
        </h2>
        <div className="span-main grid gap-3 lg:max-w-cols-8">
          <OptOut />
        </div>
      </section>
    </div>
  )
}
