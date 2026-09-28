/**
 * A 14-week study plan assuming ~2 focused hours/day (learn + practice combined),
 * ~5–6 active days a week so missed days and relaxed weekends are absorbed as buffer.
 * DSA is the spine; ML theory and system design are woven into weekends; the last two
 * weeks are a mock-interview sprint.
 */
export interface PlanWeek {
  week: number
  phase: string
  title: string
  /** Lessons to study this week (ids from lessons.ts). */
  lessonIds: string[]
  /** Problems to solve the right way this week (progress is measured against this). */
  targetProblems: number
  /** Weekend / stretch tasks — ML theory, system design, mocks. */
  extras?: string[]
}

export const PLAN: PlanWeek[] = [
  // Phase 1 — Foundations
  { week: 1, phase: 'Foundations', title: 'Arrays & Hashing + Prefix Sums', lessonIds: ['lesson-hashing', 'lesson-prefix-sums'], targetProblems: 10, extras: ['Set the daily habit: same time, same place', 'Add every hint/read problem to your Review deck'] },
  { week: 2, phase: 'Foundations', title: 'Two Pointers + Sliding Window', lessonIds: ['lesson-two-pointers', 'lesson-sliding-window'], targetProblems: 11 },
  { week: 3, phase: 'Foundations', title: 'Stack + Binary Search', lessonIds: ['lesson-stack', 'lesson-binary-search'], targetProblems: 12, extras: ['Weekend ML: study the ML Fundamentals lesson'] },

  // Phase 2 — Linear & tree structures
  { week: 4, phase: 'Structures', title: 'Linked List', lessonIds: ['lesson-linked-list'], targetProblems: 10, extras: ['Re-solve any Week 1–3 problems you only got with a hint'] },
  { week: 5, phase: 'Structures', title: 'Trees', lessonIds: ['lesson-trees'], targetProblems: 12, extras: ['Weekend system design: sketch a URL shortener on the canvas'] },
  { week: 6, phase: 'Structures', title: 'Heap / Priority Queue + Tries', lessonIds: ['lesson-heap', 'lesson-tries'], targetProblems: 10, extras: ['Weekend ML: study the LLMs & Transformers lesson'] },

  // Phase 3 — Recursion & graphs
  { week: 7, phase: 'Graphs & Recursion', title: 'Backtracking', lessonIds: ['lesson-backtracking'], targetProblems: 9 },
  { week: 8, phase: 'Graphs & Recursion', title: 'Graphs + Union-Find', lessonIds: ['lesson-graphs', 'lesson-union-find'], targetProblems: 12, extras: ['Weekend system design: design a recommendation system'] },
  { week: 9, phase: 'Graphs & Recursion', title: 'Topological Sort + Advanced Graphs', lessonIds: ['lesson-topo-sort', 'lesson-advanced-graphs'], targetProblems: 10, extras: ['Weekend ML: study the RAG & Retrieval lesson'] },

  // Phase 4 — Dynamic programming & the rest
  { week: 10, phase: 'DP & Finish', title: '1-D Dynamic Programming', lessonIds: ['lesson-1d-dp'], targetProblems: 10, extras: ['Weekend system design: design a RAG-powered search'] },
  { week: 11, phase: 'DP & Finish', title: '2-D Dynamic Programming', lessonIds: ['lesson-2d-dp'], targetProblems: 9 },
  { week: 12, phase: 'DP & Finish', title: 'Greedy · Intervals · Matrix · Bits', lessonIds: ['lesson-greedy', 'lesson-intervals', 'lesson-matrix', 'lesson-bits'], targetProblems: 12 },

  // Phase 5 — Interview sprint
  { week: 13, phase: 'Interview Sprint', title: 'Mock interviews + weak-area re-solve', lessonIds: [], targetProblems: 10, extras: ['3 DSA mock interviews', '1 ML/AI concepts mock', 'Re-solve every problem you flagged "Read"'] },
  { week: 14, phase: 'Interview Sprint', title: 'System design + company track', lessonIds: [], targetProblems: 10, extras: ['2 system design + 1 ML system design mock', 'Drill all skeletons; re-check every "cold" gap', 'Filter Practice by your target company and clear it'] },
]

export interface DailyBlock {
  time: string
  label: string
  detail: string
}

export const DAILY_BLOCKS: DailyBlock[] = [
  { time: '0:00–0:20', label: 'Warm up', detail: 'Clear your due Review cards, and re-type one skeleton from a blank screen.' },
  { time: '0:20–0:40', label: 'Learn', detail: 'On a new-pattern day, read the lesson (idea + skeleton). Otherwise, straight to problems.' },
  { time: '0:40–1:50', label: 'Practice', detail: '2 problems the right way: 30–40 min each — struggle first, derive, implement, then re-implement from blank.' },
  { time: '1:50–2:00', label: 'Log', detail: 'Mark each Cold / Hint / Read. Add anything not solved cold to your Review deck.' },
]

export const WEEKEND_NOTES: string[] = [
  'The plan assumes ~5–6 active days a week — a relaxed or skipped day is already budgeted, not a failure.',
  'Going out this weekend? Take it. Just don’t skip two days in a row — momentum is the whole game.',
  'A heavy weekend (3–4h) is the best time for a mock interview or a system-design challenge — they need an unbroken block.',
  'Falling behind? Don’t cram new problems — cut the week’s target, keep the Review cards flowing, and protect cold-solve quality over quantity.',
]
