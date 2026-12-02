"use client"

import { BookOpen, Gamepad2 } from "lucide-react"
import { useProgress } from "@/lib/store"
import { cn } from "@/lib/utils"

/*
  What leads: the lessons or the games. Named for what it puts first, not "Study" and "Play", so it is
  never mistaken for the Play tab beside it. It changes the order of things, never what is there.
  The stored values stay "study" and "play" so saved progress keeps working.
*/
export const ORDER_LABEL = { study: "Lessons first", play: "Games first" } as const

/** Phone version: one button, pressed when games come first. */
export function ModeToggle({ className }: { className?: string }) {
  const { mode, setMode, ready } = useProgress()
  const play = ready && mode === "play"
  return (
    <button
      type="button"
      aria-pressed={play}
      aria-label={ORDER_LABEL.play}
      title={play ? "Games first. Tap for lessons first." : "Lessons first. Tap for games first."}
      onClick={() => setMode(play ? "study" : "play")}
      className={cn(
        "grid size-11 place-items-center rounded-full bg-muted text-muted-foreground transition-colors",
        play && "border-signal bg-signal-soft text-signal-text",
        className
      )}
    >
      <Gamepad2 className="size-[18px]" />
    </button>
  )
}

/**
 * Lessons first or games first. Changes the order, never hides content. Two equal halves and one pill that slides
 * between them in CSS (a transform, timed by --dur-ui, still under reduced motion), so the header ships no Motion.
 */
export function ModeSwitch({ className }: { className?: string }) {
  const { mode, setMode, ready } = useProgress()
  const play = ready && mode === "play"
  return (
    <div role="group" aria-label="What comes first" className={cn("relative grid h-10 grid-cols-2 items-center rounded-full bg-muted p-1", className)}>
      {/* The pill must not take a click on the half it slides over. */}
      <span
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full bg-foreground transition-transform duration-(--dur-ui) ease-(--ease-draft) motion-reduce:transition-none",
          play && "translate-x-full"
        )}
      />
      {(
        [
          ["study", ORDER_LABEL.study, BookOpen],
          ["play", ORDER_LABEL.play, Gamepad2],
        ] as const
      ).map(([id, label, Icon]) => {
        const on = id === "play" ? play : !play
        return (
          <button
            key={id}
            type="button"
            aria-pressed={on}
            onClick={() => setMode(id)}
            className={cn(
              "relative flex h-full items-center justify-center gap-1.5 rounded-full px-3 text-sm whitespace-nowrap text-muted-foreground transition-colors duration-(--dur-ui) hover:text-foreground",
              on && "font-semibold text-background hover:text-background"
            )}
          >
            <Icon className="relative size-4" />
            <span className="relative">{label}</span>
          </button>
        )
      })}
    </div>
  )
}
