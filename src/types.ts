export type Difficulty = 'Easy' | 'Medium' | 'Hard'

export type ProblemStatus = 'todo' | 'attempted' | 'solved'

/**
 * How you arrived at a solution — the honest signal that matters. The ladder,
 * best to worst: cold (optimal, no help) → brute (you coded a working brute force
 * yourself but needed help to optimize) → hint (a nudge got you there) → read.
 * Only 'cold' reflects interview-ready skill.
 */
export type SolveMode = 'cold' | 'brute' | 'hint' | 'read'

export interface Problem {
  id: string
  title: string
  pattern: string
  difficulty: Difficulty
  url: string
  /** One-line hint about the core idea / technique. */
  keyIdea: string
  /** Optional tags, e.g. 'google' for the Google-focused track. */
  tags?: string[]
}

/** User-specific progress layered on top of a Problem (kept in the store). */
export interface ProblemProgress {
  status: ProblemStatus
  /** 0 = shaky, 5 = confident. */
  confidence: number
  notes: string
  attempts: number
  lastAttempt?: string // ISO date
  /** How you last solved it — 'cold' is the only one that counts as interview-ready. */
  solveMode?: SolveMode
  /** Plain-language plan derived BEFORE coding (the pseudocode-first scaffold). */
  plan?: string
}

export interface ConceptCard {
  id: string
  category: string
  front: string
  back: string
}

/** SM-2 review state for a single card (a concept, a problem, or a lesson skeleton). */
export interface ReviewState {
  cardId: string
  kind: 'concept' | 'problem' | 'template'
  repetitions: number
  intervalDays: number
  easeFactor: number
  due: string // ISO date
  lastReviewed?: string
}

export interface InterviewMessage {
  role: 'user' | 'assistant'
  content: string
}
