import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { CalendarDays, Clock, Target, Repeat, ExternalLink, Sparkles, RotateCcw, CheckCircle2, Minus, Plus } from 'lucide-react'
import { PLAN, DAILY_BLOCKS, WEEKEND_NOTES, type PlanWeek } from '../data/plan'
import { LESSONS } from '../data/lessons'
import { PROBLEMS } from '../data/problems'
import { useStore } from '../store/useStore'
import { PageHeader, Card } from '../components/ui'
import type { Problem } from '../types'

const byId = Object.fromEntries(PROBLEMS.map((p) => [p.id, p]))
const lessonMap = Object.fromEntries(LESSONS.map((l) => [l.id, l]))
const MS_WEEK = 7 * 86400000
const BASE_WEEKS = PLAN.length // 14 weeks at the baseline 2 hrs/day
const BASE_HOURS = 2
const MIN_WEEKS = 7
const MAX_WEEKS = 28
const HOUR_OPTIONS = [1, 1.5, 2, 3, 4]

/** Weeks needed scale inversely with daily hours: 2 hrs/day → 14 weeks. */
const weeksForHours = (hours: number) =>
  Math.max(MIN_WEEKS, Math.min(MAX_WEEKS, Math.round((BASE_WEEKS * BASE_HOURS) / hours)))

function lessonProblems(lessonId: string): Problem[] {
  const l = lessonMap[lessonId]
  if (!l) return []
  return l.problemIds ? l.problemIds.map((id) => byId[id]).filter(Boolean) : PROBLEMS.filter((p) => p.pattern === l.pattern)
}

function weekProblems(w: PlanWeek): Problem[] {
  const seen = new Set<string>()
  const out: Problem[] = []
  for (const lid of w.lessonIds) {
    for (const p of lessonProblems(lid)) {
      if (!seen.has(p.id)) {
        seen.add(p.id)
        out.push(p)
      }
    }
  }
  return out
}

const midnight = (d: Date) => {
  const x = new Date(d)
  x.setHours(0, 0, 0, 0)
  return x
}
const clamp = (n: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, n))

export default function Plan() {
  const planStart = useStore((s) => s.planStart)
  const setPlanStart = useStore((s) => s.setPlanStart)
  const planWeeks = useStore((s) => s.planWeeks)
  const setPlanWeeks = useStore((s) => s.setPlanWeeks)
  const hoursPerDay = useStore((s) => s.hoursPerDay)
  const setHoursPerDay = useStore((s) => s.setHoursPerDay)
  const progress = useStore((s) => s.progress)
  const dueReviews = useStore((s) => s.dueReviews)
  const reviews = useStore((s) => s.reviews)

  const started = Boolean(planStart)
  const hours = hoursPerDay ?? BASE_HOURS
  const suggestedWeeks = weeksForHours(hours)
  // planWeeks is a manual override; otherwise the timeline follows the hours/day suggestion.
  const totalWeeks = clamp(planWeeks ?? suggestedWeeks, MIN_WEEKS, MAX_WEEKS)
  const manualOverride = planWeeks != null && planWeeks !== suggestedWeeks
  const extended = totalWeeks > BASE_WEEKS
  const changeWeeks = (delta: number) => setPlanWeeks(clamp(totalWeeks + delta, MIN_WEEKS, MAX_WEEKS))
  // Pick hours → follow the suggestion (clear any manual week override).
  const pickHours = (h: number) => {
    setHoursPerDay(h)
    setPlanWeeks(null)
  }

  const now = midnight(new Date())
  const weeksElapsed = started ? Math.floor((now.getTime() - midnight(new Date(planStart!)).getTime()) / MS_WEEK) : 0
  // Spread the fixed curriculum across the (possibly extended) calendar, so a longer
  // timeline advances the current week more slowly instead of marking you "behind".
  const curriculumIdx = Math.floor(weeksElapsed * (BASE_WEEKS / totalWeeks))
  const currentWeekNum = started ? clamp(curriculumIdx + 1, 1, BASE_WEEKS) : 1
  const currentWeek = PLAN[currentWeekNum - 1]

  const dueCount = useMemo(() => dueReviews().length, [reviews, dueReviews])
  const totalSolved = Object.values(progress).filter((p) => p.status === 'solved').length

  const endDate = useMemo(() => {
    if (!planStart) return null
    return new Date(midnight(new Date(planStart)).getTime() + totalWeeks * MS_WEEK)
  }, [planStart, totalWeeks])

  // Pace check: expected problems solved by the end of last completed curriculum week.
  const expectedByNow = PLAN.slice(0, Math.max(0, currentWeekNum - 1)).reduce((a, w) => a + w.targetProblems, 0)
  const pace = totalSolved - expectedByNow

  // Carry-forward queue: earliest UNSOLVED problems across every week up to & including
  // the current one, deduped, so anything you skip rolls forward instead of falling off.
  const queue = useMemo(() => {
    const seen = new Set<string>()
    const out: { p: (typeof PROBLEMS)[number]; week: number }[] = []
    for (let i = 0; i < currentWeekNum; i++) {
      for (const p of weekProblems(PLAN[i])) {
        if (seen.has(p.id)) continue
        seen.add(p.id)
        if (progress[p.id]?.status !== 'solved') out.push({ p, week: i + 1 })
      }
    }
    return out
  }, [currentWeekNum, progress])
  const todaysProblems = queue.slice(0, 3)
  const backlogCount = queue.filter((x) => x.week < currentWeekNum).length

  return (
    <div className="overflow-y-auto">
      <PageHeader
        title="Study Plan"
        subtitle={`~${hours} focused hr/day · a ${totalWeeks}-week route from theory to interview-ready`}
        right={
          started ? (
            <button
              onClick={() => setPlanStart(null)}
              className="flex items-center gap-1.5 rounded-lg border border-slate-700 px-3 py-1.5 text-sm text-slate-400 hover:bg-slate-800"
              title="Reset the plan start date"
            >
              <RotateCcw className="h-4 w-4" /> Reset
            </button>
          ) : undefined
        }
      />

      <div className="mx-auto max-w-4xl space-y-8 px-8 py-8">
        {/* Start / status banner */}
        {!started ? (
          <Card className="flex flex-col items-center gap-3 py-10 text-center">
            <CalendarDays className="h-8 w-8 text-indigo-400" />
            <div className="text-lg font-medium text-slate-100">Start your 14-week plan</div>
            <p className="max-w-lg text-sm text-slate-400">
              Two hours a day, most days. The plan tracks against what you actually solve — miss a day and it just shifts,
              it doesn’t break. Ready?
            </p>
            <button
              onClick={() => setPlanStart(midnight(new Date()).toISOString())}
              className="mt-1 rounded-xl bg-indigo-500 px-5 py-2.5 font-medium text-white transition hover:bg-indigo-400"
            >
              Start today
            </button>
          </Card>
        ) : (
          <div className="grid gap-4 sm:grid-cols-3">
            <Card className="flex items-center gap-3">
              <CalendarDays className="h-7 w-7 text-indigo-400" />
              <div>
                <div className="text-lg font-semibold text-slate-100">
                  Week {currentWeekNum} <span className="text-sm font-normal text-slate-500">of {PLAN.length}</span>
                </div>
                <div className="text-xs text-slate-500">{currentWeek.phase}</div>
              </div>
            </Card>
            <Card className="flex items-center gap-3">
              <Target className="h-7 w-7 text-emerald-400" />
              <div>
                <div className="text-lg font-semibold text-slate-100">{totalSolved}/{PROBLEMS.length}</div>
                <div className={`text-xs ${pace >= 0 ? 'text-emerald-400' : 'text-amber-400'}`}>
                  {pace >= 0 ? `on track (+${pace})` : `${-pace} behind pace`}
                </div>
              </div>
            </Card>
            <Card className="flex items-center gap-3">
              <CheckCircle2 className="h-7 w-7 text-sky-400" />
              <div>
                <div className="text-lg font-semibold text-slate-100">{endDate?.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</div>
                <div className="text-xs text-slate-500">target finish</div>
              </div>
            </Card>
          </div>
        )}

        {/* Pace controls: hours/day drives the suggested timeline; weeks is a manual override */}
        {started && (
          <div className="space-y-3 rounded-xl border border-slate-800 bg-slate-900/40 px-4 py-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="w-24 shrink-0 text-sm font-medium text-slate-300">Time per day</span>
              <div className="flex flex-wrap gap-1 rounded-lg bg-slate-950/60 p-1">
                {HOUR_OPTIONS.map((h) => (
                  <button
                    key={h}
                    onClick={() => pickHours(h)}
                    className={`rounded-md px-2.5 py-1 text-xs transition ${
                      hours === h && !manualOverride ? 'bg-indigo-500/25 text-indigo-200' : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {h}h
                  </button>
                ))}
              </div>
              <span className="text-xs text-slate-500">→ suggests {suggestedWeeks} weeks</span>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="w-24 shrink-0 text-sm font-medium text-slate-300">Timeline</span>
              <div className="flex items-center gap-1 rounded-lg bg-slate-950/60 p-1">
                <button
                  onClick={() => changeWeeks(-1)}
                  disabled={totalWeeks <= MIN_WEEKS}
                  className="flex h-6 w-6 items-center justify-center rounded-md text-slate-300 hover:bg-slate-800 disabled:opacity-30"
                  title="Compress the schedule"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="w-16 text-center text-sm tabular-nums text-slate-100">{totalWeeks} wks</span>
                <button
                  onClick={() => changeWeeks(1)}
                  disabled={totalWeeks >= MAX_WEEKS}
                  className="flex h-6 w-6 items-center justify-center rounded-md text-slate-300 hover:bg-slate-800 disabled:opacity-30"
                  title="Add breathing room"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
              <span className="text-xs text-slate-500">
                {manualOverride ? 'manual override' : `matched to ${hours} hr/day`}
                {extended
                  ? ` · +${totalWeeks - BASE_WEEKS} wk breathing room`
                  : totalWeeks < BASE_WEEKS
                    ? ' · compressed, faster pace'
                    : ' · default pace'}
              </span>
            </div>
          </div>
        )}

        {/* Today's focus */}
        {started && (
          <Card>
            <div className="mb-4 flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-indigo-400" />
              <h2 className="text-sm font-semibold text-slate-200">This week’s focus — {currentWeek.title}</h2>
            </div>
            <div className="grid gap-5 md:grid-cols-3">
              <div>
                <div className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-500">Study</div>
                {currentWeek.lessonIds.length ? (
                  <ul className="space-y-1.5 text-sm">
                    {currentWeek.lessonIds.map((lid) => (
                      <li key={lid}>
                        <Link
                          to={`/learn?lesson=${lid}`}
                          className="flex items-center gap-1.5 text-slate-300 hover:text-indigo-300"
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-indigo-400" />
                          <span className="underline-offset-2 hover:underline">{lessonMap[lid]?.pattern ?? lid}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-slate-400">Interview sprint — mocks & review, no new lessons.</p>
                )}
              </div>

              <div>
                <div className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-500">Next problems</div>
                {backlogCount > 0 && (
                  <p className="mb-2 text-[11px] text-amber-300/80">
                    Carrying forward {backlogCount} from earlier weeks — clear these first.
                  </p>
                )}
                {todaysProblems.length ? (
                  <ul className="space-y-1.5">
                    {todaysProblems.map(({ p, week }) => (
                      <li key={p.id}>
                        <a href={p.url} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-sm text-slate-300 hover:text-slate-100">
                          <span className="h-1.5 w-1.5 rounded-full bg-slate-600" />
                          <span className="truncate">{p.title}</span>
                          {week < currentWeekNum && (
                            <span className="shrink-0 rounded bg-amber-500/15 px-1 text-[9px] text-amber-300">wk {week}</span>
                          )}
                          <ExternalLink className="h-3 w-3 shrink-0 text-slate-500" />
                        </a>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-slate-400">All caught up through this week — pull ahead or re-solve flagged ones.</p>
                )}
                <Link to="/practice" className="mt-2 inline-block text-xs text-indigo-300 hover:text-indigo-200">
                  Open Practice →
                </Link>
              </div>

              <div>
                <div className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-500">Review</div>
                <div className="flex items-center gap-2 text-sm text-slate-300">
                  <Repeat className="h-4 w-4 text-indigo-400" />
                  {dueCount > 0 ? `${dueCount} card${dueCount === 1 ? '' : 's'} due today` : 'No cards due — nice'}
                </div>
                {currentWeek.extras?.length ? (
                  <ul className="mt-3 space-y-1 text-xs text-slate-400">
                    {currentWeek.extras.map((e, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <span className="mt-1 h-1 w-1 rounded-full bg-amber-400/70" />
                        {e}
                      </li>
                    ))}
                  </ul>
                ) : null}
                <Link to="/review" className="mt-2 inline-block text-xs text-indigo-300 hover:text-indigo-200">
                  Open Review →
                </Link>
              </div>
            </div>
          </Card>
        )}

        {/* The daily 2 hours */}
        <section>
          <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-200">
            <Clock className="h-4 w-4 text-indigo-400" /> Your daily 2 hours
          </h2>
          <div className="grid gap-2 sm:grid-cols-2">
            {DAILY_BLOCKS.map((b) => (
              <div key={b.label} className="rounded-xl border border-slate-800 bg-slate-900/40 p-4">
                <div className="flex items-baseline justify-between">
                  <span className="text-sm font-medium text-slate-100">{b.label}</span>
                  <span className="font-mono text-xs text-slate-500">{b.time}</span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">{b.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* The calendar */}
        <section>
          <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-200">
            <CalendarDays className="h-4 w-4 text-indigo-400" /> The 14-week calendar
          </h2>
          <div className="space-y-4">
            {groupByPhase(PLAN).map(([phase, weeks]) => (
              <div key={phase}>
                <div className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-slate-600">{phase}</div>
                <div className="space-y-2">
                  {weeks.map((w) => {
                    const probs = weekProblems(w)
                    const solved = probs.filter((p) => progress[p.id]?.status === 'solved').length
                    const pct = w.targetProblems ? clamp((solved / w.targetProblems) * 100, 0, 100) : 0
                    const isCurrent = started && w.week === currentWeekNum
                    const isPast = started && w.week < currentWeekNum
                    return (
                      <div
                        key={w.week}
                        className={`rounded-xl border p-4 ${
                          isCurrent ? 'border-indigo-500/50 bg-indigo-500/10' : 'border-slate-800 bg-slate-900/40'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-semibold ${
                              isCurrent ? 'bg-indigo-500 text-white' : isPast ? 'bg-emerald-500/20 text-emerald-300' : 'bg-slate-800 text-slate-400'
                            }`}
                          >
                            {w.week}
                          </span>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2">
                              {w.lessonIds.length ? (
                                <Link
                                  to={`/learn?lesson=${w.lessonIds[0]}`}
                                  className="truncate text-sm font-medium text-slate-100 underline-offset-2 hover:text-indigo-300 hover:underline"
                                  title="Open this week's lessons"
                                >
                                  {w.title}
                                </Link>
                              ) : (
                                <span className="truncate text-sm font-medium text-slate-100">{w.title}</span>
                              )}
                              {isCurrent && <span className="rounded bg-indigo-500/20 px-1.5 py-0.5 text-[10px] text-indigo-300">this week</span>}
                            </div>
                            {w.targetProblems > 0 && (
                              <div className="mt-1.5 flex items-center gap-2">
                                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-800">
                                  <div className="h-full rounded-full bg-indigo-500" style={{ width: `${pct}%` }} />
                                </div>
                                <span className="shrink-0 text-[10px] text-slate-500">
                                  {solved}/{w.targetProblems}
                                </span>
                              </div>
                            )}
                          </div>
                        </div>
                        {w.extras?.length ? (
                          <ul className="mt-2 space-y-0.5 pl-10 text-[11px] text-slate-500">
                            {w.extras.map((e, i) => (
                              <li key={i}>· {e}</li>
                            ))}
                          </ul>
                        ) : null}
                      </div>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Making it stick */}
        <section>
          <h2 className="mb-3 text-sm font-semibold text-slate-200">Making it stick</h2>
          <ul className="space-y-2">
            {WEEKEND_NOTES.map((n, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400/70" />
                {n}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  )
}

function groupByPhase(weeks: PlanWeek[]): [string, PlanWeek[]][] {
  const out: [string, PlanWeek[]][] = []
  for (const w of weeks) {
    const last = out[out.length - 1]
    if (last && last[0] === w.phase) last[1].push(w)
    else out.push([w.phase, [w]])
  }
  return out
}
