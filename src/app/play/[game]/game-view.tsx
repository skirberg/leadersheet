"use client"

import dynamic from "next/dynamic"
import type { GameId } from "@/data/games"

// A game's page loads that game's code, not all fourteen. Each call names its import literally so Next lists the file
// in the page's HTML as a preload: the game is live as soon as it shows and no tap is lost.
const CultureGame = dynamic(() => import("@/components/play/games").then((m) => m.CultureGame))
const ConflictGame = dynamic(() => import("@/components/play/games").then((m) => m.ConflictGame))
const StyleQuizGame = dynamic(() => import("@/components/play/games").then((m) => m.StyleQuizGame))
const ValuesGame = dynamic(() => import("@/components/play/games").then((m) => m.ValuesGame))
const BiasGame = dynamic(() => import("@/components/play/games").then((m) => m.BiasGame))
const ClimbGame = dynamic(() => import("@/components/play/games").then((m) => m.ClimbGame))
const DecideGame = dynamic(() => import("@/components/play/decide").then((m) => m.DecideGame))
const TeamMathGame = dynamic(() => import("@/components/play/team-math").then((m) => m.TeamMathGame))
const JobSurvey = dynamic(() => import("@/components/play/job-survey").then((m) => m.JobSurvey))
const RewindGame = dynamic(() => import("@/components/play/rewind").then((m) => m.RewindGame))
const NetworkMap = dynamic(() => import("@/components/play/network-map").then((m) => m.NetworkMap))
const BounceSurvey = dynamic(() => import("@/components/play/bounce").then((m) => m.BounceSurvey))

export function GameView({ id }: { id: GameId }) {
  if (id === "team") return <TeamMathGame />
  if (id === "decide") return <DecideGame />
  if (id === "culture") return <CultureGame />
  if (id === "conflict") return <ConflictGame />
  if (id === "style" || id === "power" || id === "listen") return <StyleQuizGame id={id} />
  if (id === "values") return <ValuesGame />
  if (id === "job") return <JobSurvey />
  if (id === "rewind") return <RewindGame />
  if (id === "network") return <NetworkMap />
  if (id === "bounce") return <BounceSurvey />
  if (id === "bias") return <BiasGame />
  return <ClimbGame />
}
