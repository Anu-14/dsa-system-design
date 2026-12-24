import { useMemo, useState } from 'react'
import { Plus, Check, ExternalLink, Sparkles, RotateCcw, X } from 'lucide-react'
import { CONCEPTS, CONCEPT_CATEGORIES } from '../data/concepts'
import { PROBLEMS } from '../data/problems'
import { LESSONS } from '../data/lessons'
import { useStore } from '../store/useStore'
import { PageHeader, Card } from '../components/ui'
import type { ReviewState } from '../types'

const conceptMap = Object.fromEntries(CONCEPTS.map((c) => [c.id, c]))
const problemMap = Object.fromEntries(PROBLEMS.map((p) => [p.id, p]))
const lessonMap = Object.fromEntries(LESSONS.map((l) => [l.id, l]))

const GRADES = [
  { label: 'Again', grade: 1, className: 'bg-rose-500/15 text-rose-300 hover:bg-rose-500/25' },
  { label: 'Hard', grade: 3, className: 'bg-amber-500/15 text-amber-300 hover:bg-amber-500/25' },
  { label: 'Good', grade: 4, className: 'bg-sky-500/15 text-sky-300 hover:bg-sky-500/25' },
  { label: 'Easy', grade: 5, className: 'bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25' },
]

export default function Review() {
  const reviews = useStore((s) => s.reviews)
  const dueReviews = useStore((s) => s.dueReviews)
  const gradeReview = useStore((s) => s.gradeReview)
  const ensureReview = useStore((s) => s.ensureReview)
  const isTracked = useStore((s) => s.isTracked)
  const removeReview = useStore((s) => s.removeReview)
  const resetReviews = useStore((s) => s.resetReviews)

  const [revealed, setRevealed] = useState(false)

  // Recompute the due queue whenever the reviews map changes.
  const due = useMemo(() => dueReviews(), [reviews, dueReviews])
  const current: ReviewState | undefined = due[0]

  const deckSize = Object.keys(reviews).length

  function grade(g: number) {
    if (!current) return
    gradeReview(current.cardId, current.kind, g)
    setRevealed(false)
  }

  function resetDeck() {
    if (window.confirm(`Reset your review deck? This removes all ${deckSize} card${deckSize === 1 ? '' : 's'} and their scheduling. Your problem progress and streak are not affected.`)) {
      resetReviews()
      setRevealed(false)
    }
  }

  function removeCurrent() {
    if (!current) return
    removeReview(current.cardId, current.kind)
    setRevealed(false)
  }

  return (
    <div>
      <PageHeader
        title="Spaced Repetition"
        subtitle={`${due.length} due today · ${deckSize} card${deckSize === 1 ? '' : 's'} in your deck`}
        right={
          deckSize > 0 ? (
            <button
              onClick={resetDeck}
              className="flex items-center gap-1.5 rounded-lg border border-slate-700 px-3 py-1.5 text-sm text-slate-400 hover:border-rose-500/40 hover:text-rose-300"
              title="Remove every card from your review deck"
            >
              <RotateCcw className="h-4 w-4" /> Reset deck
            </button>
          ) : undefined
        }
      />

      <div className="px-8 py-6">
        {current ? (
          <div className="mx-auto max-w-2xl">
            <ReviewCard state={current} revealed={revealed} onReveal={() => setRevealed(true)} onGrade={grade} />
            <div className="mt-2 text-right">
              <button
                onClick={removeCurrent}
                className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-rose-300"
                title="Remove just this card from your deck"
              >
                <X className="h-3 w-3" /> Remove this card
              </button>
            </div>
          </div>
        ) : (
          <Card className="flex flex-col items-center gap-2 py-12 text-center">
            <Sparkles className="h-8 w-8 text-indigo-400" />
            <div className="text-lg font-medium text-slate-100">
              {deckSize === 0 ? 'Your review deck is empty' : 'All caught up for today 🎉'}
            </div>
            <p className="max-w-md text-sm text-slate-400">
              {deckSize === 0
                ? 'Add concept cards below, or add problems to review from the Practice tab. The scheduler (SM-2) then resurfaces each card right before you would forget it.'
                : 'Come back tomorrow, or add more cards to keep the streak going.'}
            </p>
          </Card>
        )}
      </div>

      {/* Concept library — seed the deck */}
      <div className="px-8 pb-12">
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">Concept library</h2>
        <div className="space-y-6">
          {CONCEPT_CATEGORIES.map((cat) => (
            <div key={cat}>
              <div className="mb-2 text-xs font-medium text-slate-400">{cat}</div>
              <div className="grid gap-2 sm:grid-cols-2">
                {CONCEPTS.filter((c) => c.category === cat).map((c) => {
                  const tracked = isTracked(c.id, 'concept')
                  return (
                    <div
                      key={c.id}
                      className="flex items-start gap-3 rounded-lg border border-slate-800 bg-slate-900/40 p-3"
                    >
                      <span className="flex-1 text-sm text-slate-300">{c.front}</span>
                      <button
                        onClick={() => ensureReview(c.id, 'concept')}
                        disabled={tracked}
                        className="mt-0.5 flex shrink-0 items-center gap-1 rounded-md border border-indigo-500/40 bg-indigo-500/10 px-2 py-1 text-xs text-indigo-300 hover:bg-indigo-500/20 disabled:opacity-50"
                      >
                        {tracked ? <Check className="h-3 w-3" /> : <Plus className="h-3 w-3" />}
                        {tracked ? 'Added' : 'Add'}
                      </button>
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function ReviewCard({
  state,
  revealed,
  onReveal,
  onGrade,
}: {
  state: ReviewState
  revealed: boolean
  onReveal: () => void
  onGrade: (g: number) => void
}) {
  const concept = state.kind === 'concept' ? conceptMap[state.cardId] : undefined
  const problem = state.kind === 'problem' ? problemMap[state.cardId] : undefined
  const lesson = state.kind === 'template' ? lessonMap[state.cardId] : undefined

  const front = lesson
    ? `Write the ${lesson.pattern} skeleton from memory.`
    : concept
      ? concept.front
      : problem
        ? `Recall the approach: ${problem.title}`
        : state.cardId
  const back = lesson ? lesson.skeleton : concept ? concept.back : problem ? problem.keyIdea : ''
  const tag = lesson ? 'Code Templates' : concept ? concept.category : problem ? problem.pattern : ''

  return (
    <Card className="mx-auto max-w-2xl">
      <div className="mb-3 flex items-center justify-between">
        <span className="rounded-md bg-slate-800 px-2 py-0.5 text-xs text-slate-400">{tag}</span>
        <span className="text-xs text-slate-500">
          {state.repetitions === 0 ? 'new' : `seen ${state.repetitions}×`} · ease {state.easeFactor}
        </span>
      </div>

      <div className="py-6 text-center">
        <div className="text-lg font-medium text-slate-100">{front}</div>
        {problem && (
          <a
            href={problem.url}
            target="_blank"
            rel="noreferrer"
            className="mt-2 inline-flex items-center gap-1 text-xs text-indigo-300 hover:text-indigo-200"
          >
            open problem <ExternalLink className="h-3 w-3" />
          </a>
        )}

        {revealed &&
          (tag === 'Code Templates' ? (
            <pre className="mt-5 overflow-x-auto whitespace-pre-wrap border-t border-slate-800 pt-5 text-left font-mono text-xs leading-relaxed text-slate-300">
              {back}
            </pre>
          ) : (
            <div className="mt-5 border-t border-slate-800 pt-5 text-sm text-slate-300">{back}</div>
          ))}
      </div>

      {revealed ? (
        <div className="grid grid-cols-4 gap-2">
          {GRADES.map((g) => (
            <button
              key={g.label}
              onClick={() => onGrade(g.grade)}
              className={`rounded-lg py-2.5 text-sm font-medium transition ${g.className}`}
            >
              {g.label}
            </button>
          ))}
        </div>
      ) : (
        <button
          onClick={onReveal}
          className="w-full rounded-lg bg-indigo-500/90 py-2.5 text-sm font-medium text-white hover:bg-indigo-500"
        >
          Show answer
        </button>
      )}
    </Card>
  )
}
