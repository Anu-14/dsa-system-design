import type { ReviewState } from '../types'

/**
 * SM-2 spaced-repetition algorithm (the one behind Anki/SuperMemo).
 *
 * Grade scale (0-5):
 *   0-2 = failed / hard  -> reset the card, review again soon
 *   3   = correct but difficult
 *   4   = correct
 *   5   = perfect recall
 */
export function schedule(state: ReviewState, grade: number, today = new Date()): ReviewState {
  const clamped = Math.max(0, Math.min(5, Math.round(grade)))

  let { repetitions, intervalDays, easeFactor } = state

  if (clamped < 3) {
    // Lapse: start the ladder over, but keep the ease factor's slow drift.
    repetitions = 0
    intervalDays = 1
  } else {
    repetitions += 1
    if (repetitions === 1) intervalDays = 1
    else if (repetitions === 2) intervalDays = 6
    else intervalDays = Math.round(intervalDays * easeFactor)
  }

  // Ease factor update (bounded below at 1.3 so cards never collapse to daily forever).
  easeFactor = easeFactor + (0.1 - (5 - clamped) * (0.08 + (5 - clamped) * 0.02))
  if (easeFactor < 1.3) easeFactor = 1.3

  const due = new Date(today)
  due.setHours(0, 0, 0, 0)
  due.setDate(due.getDate() + intervalDays)

  return {
    ...state,
    repetitions,
    intervalDays,
    easeFactor: Number(easeFactor.toFixed(2)),
    due: due.toISOString(),
    lastReviewed: today.toISOString(),
  }
}

/** A fresh card is due immediately (today). */
export function newReviewState(cardId: string, kind: ReviewState['kind'], today = new Date()): ReviewState {
  const due = new Date(today)
  due.setHours(0, 0, 0, 0)
  return {
    cardId,
    kind,
    repetitions: 0,
    intervalDays: 0,
    easeFactor: 2.5,
    due: due.toISOString(),
  }
}

export function isDue(state: ReviewState, today = new Date()): boolean {
  const end = new Date(today)
  end.setHours(23, 59, 59, 999)
  return new Date(state.due).getTime() <= end.getTime()
}
