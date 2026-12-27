import { Fragment, useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ExternalLink, Lightbulb, Eye, ListChecks, AlertTriangle, Check, Plus, Repeat, Layers, BookOpen } from 'lucide-react'
import { LESSONS, type Lesson } from '../data/lessons'
import { PROBLEMS } from '../data/problems'
import { CONCEPTS } from '../data/concepts'
import { useStore } from '../store/useStore'
import { PageHeader, DifficultyBadge } from '../components/ui'

const byId = Object.fromEntries(PROBLEMS.map((p) => [p.id, p]))
const conceptMap = Object.fromEntries(CONCEPTS.map((c) => [c.id, c]))

const trackOf = (l: Lesson) => l.track ?? 'dsa'

/** Problems for a lesson: explicit ids for cross-pattern techniques, else by pattern. */
function problemsFor(l: Lesson) {
  return l.problemIds ? l.problemIds.map((id) => byId[id]).filter(Boolean) : PROBLEMS.filter((p) => p.pattern === l.pattern)
}

export default function Learn() {
  const [params] = useSearchParams()
  const [activeId, setActiveId] = useState(() => {
    const requested = params.get('lesson')
    return requested && LESSONS.some((l) => l.id === requested) ? requested : LESSONS[0].id
  })
  // Follow deep links like /learn?lesson=lesson-hashing (e.g. from the Study Plan).
  useEffect(() => {
    const requested = params.get('lesson')
    if (requested && LESSONS.some((l) => l.id === requested)) setActiveId(requested)
  }, [params])

  const progress = useStore((s) => s.progress)
  const reviews = useStore((s) => s.reviews)
  const ensureReview = useStore((s) => s.ensureReview)

  const lesson = useMemo(() => LESSONS.find((l) => l.id === activeId) ?? LESSONS[0], [activeId])
  const isMl = trackOf(lesson) === 'ml'
  const problems = useMemo(() => (isMl ? [] : problemsFor(lesson)), [lesson, isMl])
  const concepts = useMemo(
    () => (isMl ? (lesson.conceptIds ?? []).map((id) => conceptMap[id]).filter(Boolean) : []),
    [lesson, isMl],
  )
  // Subscribe to `reviews` so tracked-state flips live.
  const drillTracked = Boolean(reviews[`template:${lesson.id}`])
  const drilledCount = LESSONS.filter((l) => reviews[`template:${l.id}`]).length
  const allDrilled = drilledCount === LESSONS.length

  const drillAll = () => LESSONS.forEach((l) => ensureReview(l.id, 'template'))

  return (
    <div className="flex h-full flex-col">
      <PageHeader
        title="Learn"
        subtitle="Study the idea and the skeleton first — then solve the problems that use it"
        right={
          <button
            onClick={drillAll}
            disabled={allDrilled}
            className="flex items-center gap-1.5 rounded-lg border border-indigo-500/40 bg-indigo-500/10 px-3 py-1.5 text-sm text-indigo-300 transition hover:bg-indigo-500/20 disabled:cursor-default disabled:opacity-60"
            title="Add every lesson's skeleton to your spaced-repetition deck"
          >
            <Layers className="h-4 w-4" />
            {allDrilled ? 'All skeletons in deck' : `Drill all skeletons (${drilledCount}/${LESSONS.length})`}
          </button>
        }
      />

      <div className="flex min-h-0 flex-1">
        {/* Syllabus */}
        <div className="w-44 shrink-0 overflow-y-auto border-r border-slate-800 py-3 sm:w-56">
          {LESSONS.map((l, i) => {
            const ml = trackOf(l) === 'ml'
            const showDivider = i === 0 || trackOf(LESSONS[i - 1]) !== trackOf(l)
            const total = ml ? lessonConceptCount(l) : problemsFor(l).length
            const done = ml
              ? (l.conceptIds ?? []).filter((id) => reviews[`concept:${id}`]).length
              : problemsFor(l).filter((p) => progress[p.id]?.status === 'solved').length
            const active = l.id === activeId
            return (
              <Fragment key={l.id}>
                {showDivider && (
                  <div className="px-3 pb-1 pt-3 text-[11px] font-semibold uppercase tracking-wide text-slate-600">
                    {ml ? 'ML / AI Theory' : 'DSA Patterns'}
                  </div>
                )}
                <button
                  onClick={() => setActiveId(l.id)}
                  className={`flex w-full items-center gap-2 px-3 py-2 text-left text-sm transition ${
                    active ? 'bg-indigo-500/15 text-indigo-300' : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
                  }`}
                >
                  <span className={`text-xs tabular-nums ${active ? 'text-indigo-400' : 'text-slate-600'}`}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="flex-1 truncate">{l.pattern}</span>
                  <span className="text-[10px] text-slate-600">
                    {done}/{total}
                  </span>
                </button>
              </Fragment>
            )
          })}
        </div>

        {/* Lesson content */}
        <div className="min-w-0 flex-1 overflow-y-auto">
          <article className="mx-auto max-w-3xl space-y-8 px-8 py-8">
            <header>
              <div className="text-xs font-medium uppercase tracking-wide text-indigo-400">
                {isMl ? 'ML / AI · ' : ''}
                {lesson.pattern}
              </div>
              <p className="mt-2 text-lg font-medium leading-snug text-slate-100">{lesson.oneLiner}</p>
            </header>

            <Section icon={Lightbulb} title="The idea">
              <div className="space-y-3 text-sm leading-relaxed text-slate-300">
                {lesson.theory.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </Section>

            <Section icon={Eye} title={isMl ? 'What you must be able to explain' : 'Recognize it when you see…'}>
              <ul className="grid gap-2 sm:grid-cols-2">
                {lesson.recognize.map((r, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400" />
                    {r}
                  </li>
                ))}
              </ul>
            </Section>

            <Section icon={Check} title={isMl ? 'The formula / mental model' : 'Skeleton to memorize'}>
              <p className="mb-2 text-xs text-slate-500">
                {isMl
                  ? 'Memorize this — it anchors the whole topic and comes up verbatim in interviews.'
                  : 'Aim to reproduce this from a blank screen before you start the problems.'}
              </p>
              <pre className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-950/70 p-4 font-mono text-xs leading-relaxed text-slate-200">
                {lesson.skeleton}
              </pre>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs text-slate-500">{lesson.complexity ? `Complexity: ${lesson.complexity}` : ''}</span>
                <button
                  onClick={() => ensureReview(lesson.id, 'template')}
                  disabled={drillTracked}
                  className="flex items-center gap-1.5 rounded-lg border border-indigo-500/40 bg-indigo-500/10 px-3 py-1.5 text-xs text-indigo-300 transition hover:bg-indigo-500/20 disabled:cursor-default disabled:opacity-60"
                >
                  {drillTracked ? <Repeat className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                  {drillTracked ? 'In your review deck' : `Drill this ${isMl ? 'in Review' : 'skeleton in Review'}`}
                </button>
              </div>
            </Section>

            <Section icon={AlertTriangle} title={isMl ? 'Common misconceptions' : 'Common pitfalls'}>
              <ul className="space-y-1.5">
                {lesson.pitfalls.map((p, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-400/70" />
                    {p}
                  </li>
                ))}
              </ul>
            </Section>

            {isMl ? (
              <Section icon={BookOpen} title={`Review these concepts (${concepts.length})`}>
                <p className="mb-3 text-xs text-slate-500">
                  Add these to your spaced-repetition deck and quiz yourself until you can explain each cold.
                </p>
                <div className="space-y-1.5">
                  {concepts.map((c) => {
                    const tracked = Boolean(reviews[`concept:${c.id}`])
                    return (
                      <div
                        key={c.id}
                        className="flex items-start gap-3 rounded-lg border border-slate-800 bg-slate-900/40 px-3 py-2"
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
              </Section>
            ) : (
              <Section icon={ListChecks} title={`Now solve these (${problems.length})`}>
                <p className="mb-3 text-xs text-slate-500">
                  Each of these is solvable with the skeleton above. Try to derive it yourself first — check the key idea
                  in Practice only when stuck.
                </p>
                <div className="space-y-1.5">
                  {problems.map((p) => {
                    const solved = progress[p.id]?.status === 'solved'
                    const cold = progress[p.id]?.solveMode === 'cold'
                    return (
                      <a
                        key={p.id}
                        href={p.url}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-3 rounded-lg border border-slate-800 bg-slate-900/40 px-3 py-2 transition hover:border-slate-600"
                      >
                        <span
                          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border text-transparent ${
                            solved ? 'border-emerald-500 bg-emerald-500/20 !text-emerald-300' : 'border-slate-700'
                          }`}
                        >
                          <Check className="h-3.5 w-3.5" />
                        </span>
                        <span className="flex-1 truncate text-sm text-slate-200">{p.title}</span>
                        {cold && (
                          <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 text-[10px] text-emerald-300">cold</span>
                        )}
                        <DifficultyBadge difficulty={p.difficulty} />
                        <ExternalLink className="h-3.5 w-3.5 text-slate-500" />
                      </a>
                    )
                  })}
                </div>
              </Section>
            )}
          </article>
        </div>
      </div>
    </div>
  )
}

const lessonConceptCount = (l: Lesson) => l.conceptIds?.length ?? 0

function Section({ icon: Icon, title, children }: { icon: typeof Lightbulb; title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-200">
        <Icon className="h-4 w-4 text-indigo-400" />
        {title}
      </h2>
      {children}
    </section>
  )
}
