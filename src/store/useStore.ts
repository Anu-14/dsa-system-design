import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { ProblemProgress, ReviewState, SolveMode } from '../types'
import { newReviewState, schedule, isDue } from '../lib/srs'

/** Persisted canvas snapshot (React Flow nodes/edges stored as plain JSON). */
export interface SavedDesign {
  nodes: unknown[]
  edges: unknown[]
  updatedAt: string
}

/** Local date as YYYY-MM-DD (for activity/streak tracking). */
export const dayKey = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`

const bumpToday = (activity: Record<string, number>) => ({
  ...activity,
  [dayKey()]: (activity[dayKey()] ?? 0) + 1,
})

interface AppState {
  progress: Record<string, ProblemProgress>
  reviews: Record<string, ReviewState> // key = `${kind}:${cardId}`
  designs: Record<string, SavedDesign>
  /** date (YYYY-MM-DD) -> number of study actions that day. Powers the streak. */
  activity: Record<string, number>
  /** ISO date the user started the study plan (null until they begin). */
  planStart: string | null
  setPlanStart: (iso: string | null) => void
  /** Manual override of calendar weeks (null = derive from hours/day). */
  planWeeks: number | null
  setPlanWeeks: (weeks: number | null) => void
  /** Hours/day the user commits to (null = the 2h default). Drives the suggested week count. */
  hoursPerDay: number | null
  setHoursPerDay: (hours: number | null) => void

  // --- problem tracking ---
  getProgress: (problemId: string) => ProblemProgress
  setStatus: (problemId: string, status: ProblemProgress['status']) => void
  setConfidence: (problemId: string, confidence: number) => void
  setNotes: (problemId: string, notes: string) => void
  setPlan: (problemId: string, plan: string) => void
  logAttempt: (problemId: string) => void
  setSolveMode: (problemId: string, solveMode: SolveMode) => void

  // --- spaced repetition ---
  ensureReview: (cardId: string, kind: ReviewState['kind']) => void
  gradeReview: (cardId: string, kind: ReviewState['kind'], grade: number) => void
  dueReviews: () => ReviewState[]
  isTracked: (cardId: string, kind: ReviewState['kind']) => boolean
  removeReview: (cardId: string, kind: ReviewState['kind']) => void
  resetReviews: () => void

  // --- system design canvas ---
  saveDesign: (name: string, nodes: unknown[], edges: unknown[]) => void
  deleteDesign: (name: string) => void
}

const emptyProgress: ProblemProgress = {
  status: 'todo',
  confidence: 0,
  notes: '',
  attempts: 0,
}

const key = (kind: string, cardId: string) => `${kind}:${cardId}`

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      progress: {},
      reviews: {},
      designs: {},
      activity: {},
      planStart: null,
      planWeeks: null,
      hoursPerDay: null,

      setPlanStart: (iso) => set({ planStart: iso }),
      setPlanWeeks: (weeks) => set({ planWeeks: weeks }),
      setHoursPerDay: (hours) => set({ hoursPerDay: hours }),

      getProgress: (problemId) => get().progress[problemId] ?? emptyProgress,

      setStatus: (problemId, status) =>
        set((s) => ({
          progress: {
            ...s.progress,
            [problemId]: { ...(s.progress[problemId] ?? emptyProgress), status },
          },
          activity: bumpToday(s.activity),
        })),

      setConfidence: (problemId, confidence) =>
        set((s) => ({
          progress: {
            ...s.progress,
            [problemId]: { ...(s.progress[problemId] ?? emptyProgress), confidence },
          },
        })),

      setNotes: (problemId, notes) =>
        set((s) => ({
          progress: {
            ...s.progress,
            [problemId]: { ...(s.progress[problemId] ?? emptyProgress), notes },
          },
        })),

      setPlan: (problemId, plan) =>
        set((s) => ({
          progress: {
            ...s.progress,
            [problemId]: { ...(s.progress[problemId] ?? emptyProgress), plan },
          },
        })),

      logAttempt: (problemId) =>
        set((s) => {
          const prev = s.progress[problemId] ?? emptyProgress
          return {
            progress: {
              ...s.progress,
              [problemId]: {
                ...prev,
                attempts: prev.attempts + 1,
                lastAttempt: new Date().toISOString(),
                status: prev.status === 'todo' ? 'attempted' : prev.status,
              },
            },
            activity: bumpToday(s.activity),
          }
        }),

      setSolveMode: (problemId, solveMode) =>
        set((s) => {
          const prev = s.progress[problemId] ?? emptyProgress
          return {
            progress: {
              ...s.progress,
              // Recording a solve implies the problem is solved.
              [problemId]: { ...prev, solveMode, status: 'solved' },
            },
            activity: bumpToday(s.activity),
          }
        }),

      ensureReview: (cardId, kind) =>
        set((s) => {
          const k = key(kind, cardId)
          if (s.reviews[k]) return s
          return { reviews: { ...s.reviews, [k]: newReviewState(cardId, kind) } }
        }),

      gradeReview: (cardId, kind, grade) =>
        set((s) => {
          const k = key(kind, cardId)
          const state = s.reviews[k] ?? newReviewState(cardId, kind)
          return { reviews: { ...s.reviews, [k]: schedule(state, grade) }, activity: bumpToday(s.activity) }
        }),

      dueReviews: () =>
        Object.values(get().reviews)
          .filter((r) => isDue(r))
          .sort((a, b) => new Date(a.due).getTime() - new Date(b.due).getTime()),

      isTracked: (cardId, kind) => Boolean(get().reviews[key(kind, cardId)]),

      removeReview: (cardId, kind) =>
        set((s) => {
          const next = { ...s.reviews }
          delete next[key(kind, cardId)]
          return { reviews: next }
        }),

      resetReviews: () => set({ reviews: {} }),

      saveDesign: (name, nodes, edges) =>
        set((s) => ({
          designs: {
            ...s.designs,
            [name]: { nodes, edges, updatedAt: new Date().toISOString() },
          },
        })),

      deleteDesign: (name) =>
        set((s) => {
          const next = { ...s.designs }
          delete next[name]
          return { designs: next }
        }),
    }),
    { name: 'dsa-trainer-v1' },
  ),
)
