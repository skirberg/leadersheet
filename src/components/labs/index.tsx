"use client"

import { FirstUse } from "@/components/site/first-use"
import dynamic from "next/dynamic"

// A lesson loads the file its own model lives in, not all four. Each call names its import literally so Next can
// list that file in the page's HTML as a preload: the code arrives with the page, so the model is live when it
// shows and no tap is lost (a hidden import, inside a helper, gets no preload and leaves the model dead for a moment).
// Importing the four files directly put all 24 models on every lesson.
const CultureLab = dynamic(() => import("./labs-a").then((m) => m.CultureLab))
const EiLab = dynamic(() => import("./labs-a").then((m) => m.EiLab))
const ManageLab = dynamic(() => import("./labs-a").then((m) => m.ManageLab))
const StructureLab = dynamic(() => import("./labs-a").then((m) => m.StructureLab))
const ConflictLab = dynamic(() => import("./labs-b").then((m) => m.ConflictLab))
const DecisionLab = dynamic(() => import("./labs-b").then((m) => m.DecisionLab))
const KotterLab = dynamic(() => import("./labs-b").then((m) => m.KotterLab))
const TeamLab = dynamic(() => import("./labs-b").then((m) => m.TeamLab))
const EnergyLab = dynamic(() => import("./labs-c").then((m) => m.EnergyLab))
const LadderLab = dynamic(() => import("./labs-c").then((m) => m.LadderLab))
const MotivationLab = dynamic(() => import("./labs-c").then((m) => m.MotivationLab))
const TapLab = dynamic(() => import("./labs-c").then((m) => m.TapLab))
const CoachLab = dynamic(() => import("./labs-d").then((m) => m.CoachLab))
const CrisisLab = dynamic(() => import("./labs-d").then((m) => m.CrisisLab))
const CulturesLab = dynamic(() => import("./labs-d").then((m) => m.CulturesLab))
const EthicsLab = dynamic(() => import("./labs-d").then((m) => m.EthicsLab))
const FullRangeLab = dynamic(() => import("./labs-d").then((m) => m.FullRangeLab))
const NegotiateLab = dynamic(() => import("./labs-d").then((m) => m.NegotiateLab))
const NetworkLab = dynamic(() => import("./labs-d").then((m) => m.NetworkLab))
const PairsLab = dynamic(() => import("./labs-d").then((m) => m.PairsLab))
const PowerLab = dynamic(() => import("./labs-d").then((m) => m.PowerLab))
const ReplyLab = dynamic(() => import("./labs-d").then((m) => m.ReplyLab))
const SelfLab = dynamic(() => import("./labs-d").then((m) => m.SelfLab))
const StylesLab = dynamic(() => import("./labs-d").then((m) => m.StylesLab))
const TrustLab = dynamic(() => import("./labs-d").then((m) => m.TrustLab))
const VoiceLab = dynamic(() => import("./labs-d").then((m) => m.VoiceLab))

function ListeningLabs() {
  return (
    <div className="grid gap-6">
      <TapLab />
      <ReplyLab />
      <PairsLab />
    </div>
  )
}

const LABS: Record<string, React.ComponentType> = {
  manage: ManageLab,
  ei: EiLab,
  structure: StructureLab,
  culture: CultureLab,
  kotter: KotterLab,
  team: TeamLab,
  conflict: ConflictLab,
  decision: DecisionLab,
  tap: ListeningLabs,
  motivation: MotivationLab,
  ladder: LadderLab,
  energy: EnergyLab,
  power: PowerLab,
  styles: StylesLab,
  fullrange: FullRangeLab,
  trust: TrustLab,
  ethics: EthicsLab,
  negotiate: NegotiateLab,
  coach: CoachLab,
  network: NetworkLab,
  cultures: CulturesLab,
  crisis: CrisisLab,
  voice: VoiceLab,
  self: SelfLab,
}

export function SessionLab({ lab }: { lab: string }) {
  const L = LABS[lab]
  return L ? (
    <FirstUse event="Lab used" props={{ lab }}>
      <L />
    </FirstUse>
  ) : null
}
