import Link from "next/link"
import { BRAND, Wordmark } from "@/brand"
import { SearchButton } from "./command-menu"
import { ThemeToggle } from "./theme-toggle"
import { BottomNav, DesktopNav } from "./nav"
import { ModeSwitch, ModeToggle } from "@/components/play/mode-switch"
import { StreakChip } from "@/components/learn/streak"

// A server component: the bar, the wordmark and the layout are HTML; only the navs (which section is on), the streak,
// the order switch, search and the theme button are client components (Total Blocking Time: less to hydrate).
export function SiteHeader() {
  return (
    <>
      {/* The bar spans the page frame, so its edges are the first and last column lines of every page below it. */}
      <header className="frame sticky top-0 z-40 print:hidden pt-[calc(env(safe-area-inset-top)+12px)]">
        <div className="flex h-14 items-center gap-2 rounded-full border border-border bg-card pr-2 pl-5 shadow-[0_1px_2px_rgb(0_0_0/0.04)] min-[360px]:gap-4 lg:gap-6">
          <Link href="/" className="-ml-1 flex min-h-11 items-center rounded-md px-1" aria-label={`${BRAND.name}, home`}>
            {/* The smallest phones (320 px) fit the wordmark and three buttons only with a slightly smaller mark. */}
            <Wordmark className="max-[359px]:h-4" />
          </Link>
          <DesktopNav />
          <div className="ml-auto flex items-center gap-1.5">
            <StreakChip className="hidden xl:inline-flex" />
            <ModeSwitch className="hidden lg:flex" />
            <ModeToggle className="lg:hidden" />
            <SearchButton />
            <ThemeToggle />
          </div>
        </div>
      </header>
      {/* Phone: thumb-reach tabs at the bottom */}
      <BottomNav />
    </>
  )
}
