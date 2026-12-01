// What a client component needs about decision cases without the cases themselves: the types, the grade labels and
// caseKeys. A lesson page imports this, so it doesn't download all 24 cases to show its one (src/data/cases.ts).

export type Grade = "strong" | "tradeoff" | "costly"

export type CaseChoice = {
  /** What you do, in your own words. */
  says: string
  grade: Grade
  /** What happens, and what the lesson's readings say about it. */
  then: string
  /** The row of the case's framework this choice puts to work. */
  row: number
  /** Lab state this choice writes, so the model above shows it. */
  set?: Record<string, unknown>
  /** Lab state written only when the visitor has none yet (never overwrites their own answer). */
  seed?: Record<string, unknown>
}

export type Case = {
  sheet: string
  /** Who you are in the case. */
  role: string
  setup: string
  ask: string
  /** The framework whose rows the choices land on. */
  fw: string
  /** What the model above shows after a choice, for lessons whose model moves. */
  moves?: string
  choices: CaseChoice[]
}

export const GRADE_LABEL: Record<Grade, string> = {
  strong: "Strong call",
  tradeoff: "Trade-off",
  costly: "Costly",
}

/** Every lab key any choice in the case writes, so the visitor's own values can be saved first and put back. */
export const caseKeys = (c: Case) => [...new Set(c.choices.flatMap((ch) => [...Object.keys(ch.set ?? {}), ...Object.keys(ch.seed ?? {})]))]
