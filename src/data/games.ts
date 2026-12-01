/*
  Arcade content. All items are original. The "which one are you" quizzes map onto the public
  models from the readings (the culture map's two axes, the five conflict modes, Goleman's six
  styles, the six bases of power, the four listening goals) and are for fun, not validated
  assessments.
*/

export type GameId = "team" | "decide" | "culture" | "conflict" | "style" | "power" | "listen" | "values" | "job" | "rewind" | "network" | "bounce" | "bias" | "climb"

export const GAMES: {
  id: GameId
  title: string
  /** What it is, in the words people search for: the arcade card's label and the link from its framework's page. */
  search: string
  kind: string
  blurb: string
  sheet: string
  minutes: string
}[] = [
  { id: "team", title: "Team math", search: "Channels formula", kind: "Drag", blurb: "Grow a team from 3 to 20 and watch the lines between people multiply. Then split one.", sheet: "s6", minutes: "3 min" },
  { id: "decide", title: "How do you decide?", search: "Decision style test", kind: "Test", blurb: "Ten calls put you on the line from deciding alone to letting the team decide.", sheet: "s19", minutes: "3 min" },
  { id: "culture", title: "Which culture fits you?", search: "Culture quiz", kind: "Quiz", blurb: "Eight questions put you on the culture map.", sheet: "s4", minutes: "2 min" },
  { id: "conflict", title: "How do you fight?", search: "Conflict style quiz", kind: "Quiz", blurb: "Six everyday clashes reveal your go-to conflict style.", sheet: "s7", minutes: "2 min" },
  { id: "style", title: "Which leadership style is yours?", search: "Leadership style quiz", kind: "Quiz", blurb: "Six situations show which of Goleman’s six styles you reach for.", sheet: "s14", minutes: "2 min" },
  { id: "power", title: "Where does your power come from?", search: "Power quiz", kind: "Quiz", blurb: "Six situations trace why people go along with you.", sheet: "s13", minutes: "2 min" },
  { id: "listen", title: "What kind of listener are you?", search: "Listening styles quiz", kind: "Quiz", blurb: "Eight moments show what you listen for.", sheet: "s9", minutes: "2 min" },
  { id: "values", title: "What do you value?", search: "Values card sort", kind: "Card sort", blurb: "Pick ten values, rank five, then check them against your week.", sheet: "s24", minutes: "3 min" },
  { id: "job", title: "Diagnose your job", search: "Job Diagnostic Survey", kind: "Survey", blurb: "Hackman and Oldham’s Job Diagnostic Survey scores your own job on the five characteristics.", sheet: "s10", minutes: "4 min" },
  { id: "rewind", title: "Rewind: the late reports", search: "Feedback practice", kind: "Conversation", blurb: "Give hard feedback one line at a time. Rewind any line and try another.", sheet: "s11", minutes: "3 min" },
  { id: "network", title: "Map your network", search: "Network map", kind: "Map", blurb: "Name the people you talk work through with, mark who knows whom, and see how closed your circle is.", sheet: "s20", minutes: "4 min" },
  { id: "bounce", title: "How fast do you bounce back?", search: "Resilience scale", kind: "Survey", blurb: "Six statements from the Brief Resilience Scale score how quickly you recover after stress.", sheet: "s22", minutes: "1 min" },
  { id: "bias", title: "Bias blitz", search: "Cognitive bias quiz", kind: "60 seconds", blurb: "Spot the trap in each pitch before the clock runs out.", sheet: "s8", minutes: "1 min" },
  { id: "climb", title: "Kotter climb", search: "Kotter’s 8 steps quiz", kind: "Speed run", blurb: "Tap the eight steps of change in order. Beat your time.", sheet: "s5", minutes: "1 min" },
]

export const gameForSheet = (sid: string) => GAMES.find((g) => g.sheet === sid)

export const LISTEN_STYLES: Record<string, string> = {
  Relational: "You listen for feelings and connection.",
  Analytical: "You hear the whole message before you judge it.",
  "Task-oriented": "You want the point, and you notice when time is wasted.",
  Critical: "You listen for errors and things that do not add up.",
}

export const POWER_BASES: Record<string, string> = {
  Reward: "People cooperate because you can give them something they want.",
  Coercive: "People cooperate because crossing you would cost them.",
  Legitimate: "People cooperate because your role gives you the right to ask.",
  Expert: "People cooperate because they believe you know more.",
  Referent: "People cooperate because they like you and want to be like you.",
  Informational: "People cooperate because your facts and arguments persuade them.",
}

export const LEAD_STYLES: Record<string, string> = {
  Coercive: "“Do what I tell you.” Works in a crisis; hurts the climate when it is the default.",
  Authoritative: "“Come with me.” Sets a clear direction. The most positive effect on climate in Goleman’s data.",
  Affiliative: "“People come first.” Heals rifts and carries people through stressful times.",
  Democratic: "“What do you think?” Builds buy-in and draws out good ideas.",
  Pacesetting: "“Do as I do, now.” Quick results from a strong team; wears others down if overused.",
  Coaching: "“Try this.” Develops people for the long term.",
}

export const VALUES = [
  "Achievement", "Adventure", "Balance", "Community", "Courage", "Creativity", "Curiosity", "Excellence",
  "Fairness", "Faith", "Family", "Freedom", "Friendship", "Fun", "Growth", "Health",
  "Honesty", "Independence", "Influence", "Justice", "Kindness", "Learning", "Loyalty", "Purpose",
  "Recognition", "Respect", "Responsibility", "Security", "Service", "Stability", "Wealth", "Wisdom",
]

/*
  The values card sort's gap. week[v] is how much of last week went to v, from 0 (none) to 3 (a lot). A value in your
  top two is starved when it got none or a little of the week and a value you ranked below it got more. A week that
  follows your ranking (a lot, a little, none, none, none) has no gap.
*/
/*
  The values mirror: a link that carries someone's top five, in their order, and the first name they give, so the
  people they send it to can pick the five values they see in them and then compare. Nothing is stored anywhere: the
  five ride in the part of the link after #, which browsers never send to the server. One letter per value.
*/
const MIRROR_ABC = "abcdefghijklmnopqrstuvwxyz234567"

export function mirrorHash(ranked: string[], name: string) {
  const v = ranked.map((x) => MIRROR_ABC[VALUES.indexOf(x)]).join("")
  const n = name.trim().slice(0, 24)
  return `#v=${v}${n ? `&n=${encodeURIComponent(n)}` : ""}`
}

/** The five and the name a mirror link carries, or null when the link is incomplete or edited by hand. */
export function readMirror(hash: string): { five: string[]; name: string } | null {
  const p = new URLSearchParams(hash.replace(/^#/, ""))
  const five = [...(p.get("v") ?? "")].map((c) => VALUES[MIRROR_ABC.indexOf(c)]).filter((v): v is string => !!v)
  if (five.length !== 5 || new Set(five).size !== 5) return null
  return { five, name: (p.get("n") ?? "").trim().slice(0, 24) }
}

export function valuesGap(ranked: string[], week: Record<string, number>) {
  return ranked.slice(0, 2).filter((v, i) => week[v] <= 1 && ranked.slice(i + 1).some((u) => week[u] > week[v]))
}

/*
  The card sort's result, kept in this browser (the progress store) so it is still there after a reload, with the
  mirror link to send. Read back through readValues, which drops anything malformed rather than trusting storage.
*/
export type SavedValues = { picked: string[]; ranked: string[]; week: Record<string, number>; at: string }

export function readValues(x: unknown): SavedValues | null {
  if (!x || typeof x !== "object") return null
  const v = x as Partial<SavedValues>
  const known = (a: unknown): a is string[] => Array.isArray(a) && a.every((s) => typeof s === "string" && VALUES.includes(s)) && new Set(a).size === a.length
  if (!known(v.picked) || !known(v.ranked) || v.picked.length !== 10 || v.ranked.length !== 5 || !v.ranked.every((r) => v.picked!.includes(r))) return null
  const week = v.week && typeof v.week === "object" ? v.week : {}
  if (!v.ranked.every((r) => Number.isInteger(week[r]) && week[r] >= 0 && week[r] <= 3)) return null
  return { picked: v.picked, ranked: v.ranked, week: Object.fromEntries(v.ranked.map((r) => [r, week[r]])), at: typeof v.at === "string" ? v.at : "" }
}

/*
  The mirror's answer, sent back. A friend who picked five values in you sends a link to /sheet/ that carries their
  five, the five they compared with and their first name, after the # (never sent to a server). Opening it puts the
  answer on your sheet.
*/
export type MirrorAnswer = { by: string; seen: string[]; of: string[]; at: string }

const letters = (vs: string[]) => vs.map((x) => MIRROR_ABC[VALUES.indexOf(x)]).join("")
const fromLetters = (s: string) => [...s].map((c) => VALUES[MIRROR_ABC.indexOf(c)]).filter((v): v is string => !!v)
const five = (a: string[]) => a.length === 5 && new Set(a).size === 5

export function mirrorBackHash(seen: string[], of: string[], by: string) {
  const n = by.trim().slice(0, 24)
  return `#seen=${letters(seen)}&of=${letters(of)}${n ? `&by=${encodeURIComponent(n)}` : ""}`
}

/** The answer a back link carries, or null when it is incomplete or edited by hand. */
export function readMirrorBack(hash: string): Omit<MirrorAnswer, "at"> | null {
  const p = new URLSearchParams(hash.replace(/^#/, ""))
  if (!p.has("seen")) return null
  const seen = fromLetters(p.get("seen") ?? "")
  const of = fromLetters(p.get("of") ?? "")
  if (!five(seen) || !five(of)) return null
  return { seen, of, by: (p.get("by") ?? "").trim().slice(0, 24) }
}

export function readMirrorAnswers(x: unknown): MirrorAnswer[] {
  if (!Array.isArray(x)) return []
  return x.filter(
    (a): a is MirrorAnswer =>
      !!a && typeof a === "object" && typeof a.by === "string" && Array.isArray(a.seen) && Array.isArray(a.of) && five(a.seen.filter((v: unknown) => VALUES.includes(v as string))) && five(a.of.filter((v: unknown) => VALUES.includes(v as string)))
  )
}

/** Adds an answer, newest first. The same person sending the same five again replaces their earlier one; twelve at most. */
export function addMirrorAnswer(list: MirrorAnswer[], a: MirrorAnswer) {
  const same = (x: MirrorAnswer) => x.by.toLowerCase() === a.by.toLowerCase() && (a.by !== "" || x.seen.join() === a.seen.join())
  return [a, ...list.filter((x) => !same(x))].slice(0, 12)
}

/** How many of someone's five are in the five they were asked about. */
export const mirrorMatch = (a: Pick<MirrorAnswer, "seen" | "of">) => a.seen.filter((v) => a.of.includes(v)).length

/** The values people picked in you most often, most first (ties in the order of your own five, then the list). */
export function mostSeen(answers: MirrorAnswer[], mine: string[] = []) {
  const count = new Map<string, number>()
  for (const a of answers) for (const v of a.seen) count.set(v, (count.get(v) ?? 0) + 1)
  const rank = (v: string) => (mine.includes(v) ? mine.indexOf(v) : 5 + VALUES.indexOf(v))
  return [...count.entries()].toSorted((a, b) => b[1] - a[1] || rank(a[0]) - rank(b[0])).map(([v, n]) => ({ value: v, n }))
}

export { MIRROR_ABC }
