import { Link } from 'react-router-dom'
import { useRef } from 'react'
import { ListChecks, Repeat, MessagesSquare, Network, TrendingUp, GraduationCap, Flame, Download, Upload } from 'lucide-react'
import { PROBLEMS, PATTERNS } from '../data/problems'
import { LESSONS } from '../data/lessons'
import { COMPANIES } from '../data/companyTags'

// Problem pattern -> its Learn lesson id (DSA lessons share the pattern name).
const lessonForPattern: Record<string, string> = Object.fromEntries(
  LESSONS.filter((l) => (l.track ?? 'dsa') === 'dsa').map((l) => [l.pattern, l.id]),
)
import { useStore, dayKey } from '../store/useStore'
import { PageHeader, Card } from '../components/ui'

/** Streak stats from the activity map. */
function computeStreak(activity: Record<string, number>) {
  const active = (d: Date) => Boolean(activity[dayKey(d)])
  // Current streak: consecutive active days ending today (or yesterday, if today isn't done yet).
  let current = 0
  const cur = new Date()
  cur.setHours(0, 0, 0, 0)
  if (!active(cur)) cur.setDate(cur.getDate() - 1)
  while (active(cur)) {
    current++
    cur.setDate(cur.getDate() - 1)
  }
  // Longest run over all history.
  const keys = Object.keys(activity).sort()
  let longest = 0
  let run = 0
  let prev: number | null = null
  for (const k of keys) {
    const t = new Date(`${k}T00:00:00`).getTime()
    run = prev !== null && t - prev === 86400000 ? run + 1 : 1
    longest = Math.max(longest, run)
    prev = t
  }
  // Last 14 days for the strip.
  const last14: { active: boolean; today: boolean }[] = []
  for (let i = 13; i >= 0; i--) {
    const d = new Date()
    d.setHours(0, 0, 0, 0)
    d.setDate(d.getDate() - i)
    last14.push({ active: active(d), today: i === 0 })
  }
  return { current, longest, total: keys.length, last14 }
}

export default function Dashboard() {
  const progress = useStore((s) => s.progress)
  const dueReviews = useStore((s) => s.dueReviews)
  const reviews = useStore((s) => s.reviews)
  const activity = useStore((s) => s.activity)
  const streak = computeStreak(activity)
  const fileRef = useRef<HTMLInputElement>(null)

  function exportData() {
    const s = useStore.getState()
    const payload = {
      app: 'dsa-trainer',
      version: 1,
      exportedAt: new Date().toISOString(),
      state: {
        progress: s.progress,
        reviews: s.reviews,
        designs: s.designs,
        activity: s.activity,
        planStart: s.planStart,
        planWeeks: s.planWeeks,
        hoursPerDay: s.hoursPerDay,
      },
    }
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `dsa-trainer-backup-${dayKey()}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  function importData(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result))
        const st = parsed.state ?? parsed
        if (!st || typeof st.progress !== 'object' || typeof st.reviews !== 'object') {
          throw new Error("this doesn't look like a trainer backup")
        }
        if (!window.confirm('Import will replace all progress on THIS device with the backup. Continue?')) return
        useStore.setState({
          progress: st.progress ?? {},
          reviews: st.reviews ?? {},
          designs: st.designs ?? {},
          activity: st.activity ?? {},
          planStart: st.planStart ?? null,
          planWeeks: st.planWeeks ?? null,
          hoursPerDay: st.hoursPerDay ?? null,
        })
        window.alert('Progress imported ✓')
      } catch (err) {
        window.alert(`Could not import: ${err instanceof Error ? err.message : 'invalid file'}`)
      } finally {
        if (fileRef.current) fileRef.current.value = ''
      }
    }
    reader.readAsText(file)
  }

  const solved = Object.values(progress).filter((p) => p.status === 'solved').length
  const cold = Object.values(progress).filter((p) => p.solveMode === 'cold').length
  const modeCounts = { cold: 0, brute: 0, hint: 0, read: 0 }
  for (const p of Object.values(progress)) if (p.solveMode) modeCounts[p.solveMode]++
  const anyMode = modeCounts.cold + modeCounts.brute + modeCounts.hint + modeCounts.read > 0
  const dueCount = dueReviews().length
  const deckSize = Object.keys(reviews).length
  const pct = Math.round((solved / PROBLEMS.length) * 100)

  const byPattern = PATTERNS.map((pattern) => {
    const items = PROBLEMS.filter((p) => p.pattern === pattern)
    const done = items.filter((p) => progress[p.id]?.status === 'solved').length
    return { pattern, done, total: items.length }
  }).sort((a, b) => b.done / b.total - a.done / a.total)

  const byCompany = COMPANIES.map((c) => {
    const items = PROBLEMS.filter((p) => p.tags?.includes(c.id))
    const done = items.filter((p) => progress[p.id]?.status === 'solved').length
    return { ...c, done, total: items.length }
  }).sort((a, b) => b.total - a.total)

  return (
    <div>
      <PageHeader title="Dashboard" subtitle="Your training at a glance" />

      <div className="space-y-6 px-8 py-6">
        {/* Stat tiles */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Stat icon={TrendingUp} label="Solved cold (no help)" value={`${cold}/${PROBLEMS.length}`} accent="text-emerald-400" to="/practice" />
          <Stat icon={ListChecks} label="Solved total" value={solved} accent="text-amber-400" to="/practice" />
          <Stat icon={Repeat} label="Reviews due today" value={dueCount} accent="text-indigo-400" to="/review" />
          <Stat icon={Repeat} label="Cards in deck" value={deckSize} accent="text-sky-400" to="/review" />
        </div>

        {/* Streak */}
        <Card>
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <Flame className={`h-9 w-9 ${streak.current > 0 ? 'text-orange-400' : 'text-slate-600'}`} />
              <div>
                <div className="text-2xl font-semibold text-slate-100">
                  {streak.current} <span className="text-base font-normal text-slate-400">day{streak.current === 1 ? '' : 's'}</span>
                </div>
                <div className="text-xs text-slate-500">
                  {streak.current > 0
                    ? `current streak · longest ${streak.longest} · ${streak.total} active day${streak.total === 1 ? '' : 's'}`
                    : 'Solve one problem or clear a review today to start a streak.'}
                </div>
              </div>
            </div>
            <div>
              <div className="mb-1.5 text-right text-[10px] uppercase tracking-wide text-slate-600">Last 14 days</div>
              <div className="flex gap-1">
                {streak.last14.map((d, i) => (
                  <span
                    key={i}
                    title={d.today ? 'Today' : ''}
                    className={`h-5 w-3.5 rounded-sm ${
                      d.active ? 'bg-orange-400/80' : 'bg-slate-800'
                    } ${d.today ? 'ring-1 ring-inset ring-orange-300' : ''}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </Card>

        {/* Overall progress */}
        <Card>
          <div className="mb-2 flex items-center justify-between text-sm">
            <span className="font-medium text-slate-200">Overall completion</span>
            <span className="text-slate-400">{pct}%</span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
            <div className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-emerald-400 transition-all" style={{ width: `${pct}%` }} />
          </div>
        </Card>

        {/* How you're solving — the solve-mode ladder */}
        {anyMode && (
          <Card>
            <div className="mb-3 text-sm font-medium text-slate-200">How you’re solving</div>
            <div className="flex flex-wrap gap-x-6 gap-y-3">
              <ModeStat color="#34d399" label="Cold" value={modeCounts.cold} />
              <ModeStat color="#38bdf8" label="Brute force" value={modeCounts.brute} />
              <ModeStat color="#fbbf24" label="Hint" value={modeCounts.hint} />
              <ModeStat color="#fb7185" label="Read" value={modeCounts.read} />
            </div>
            <p className="mt-3 text-xs text-slate-500">
              Climb the ladder: Read → Brute force → Hint → Cold. Only Cold is interview-ready — but every step up is real progress.
            </p>
          </Card>
        )}

        {/* Per-pattern breakdown */}
        <div className="grid gap-6 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <div className="mb-4 text-sm font-medium text-slate-200">Progress by pattern</div>
            <div className="space-y-3">
              {byPattern.map(({ pattern, done, total }) => {
                const lessonId = lessonForPattern[pattern]
                const row = (
                  <>
                    <div className="mb-1 flex justify-between text-xs">
                      <span className={`text-slate-300 ${lessonId ? 'group-hover:text-indigo-300' : ''}`}>{pattern}</span>
                      <span className="text-slate-500">
                        {done}/{total}
                      </span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                      <div className="h-full rounded-full bg-indigo-500" style={{ width: `${(done / total) * 100}%` }} />
                    </div>
                  </>
                )
                return lessonId ? (
                  <Link key={pattern} to={`/learn?lesson=${lessonId}`} className="group block" title={`Learn: ${pattern}`}>
                    {row}
                  </Link>
                ) : (
                  <div key={pattern}>{row}</div>
                )
              })}
            </div>
          </Card>

          {/* Quick actions */}
          <div className="space-y-3">
            <QuickAction to="/learn" icon={GraduationCap} title="Learn a pattern" desc="Theory + skeleton first" />
            <QuickAction to="/practice" icon={ListChecks} title="Practice problems" desc="Solve & track by pattern" />
            <QuickAction to="/review" icon={Repeat} title={dueCount > 0 ? `Review ${dueCount} due` : 'Review deck'} desc="Spaced repetition" highlight={dueCount > 0} />
            <QuickAction to="/interview" icon={MessagesSquare} title="Mock interview" desc="Practice out loud with AI" />
            <QuickAction to="/design" icon={Network} title="System design" desc="Sketch an architecture" />
          </div>
        </div>

        {/* Per-company breakdown */}
        <Card>
          <div className="mb-1 flex items-baseline justify-between">
            <span className="text-sm font-medium text-slate-200">Progress by company</span>
            <span className="text-xs text-slate-500">solved / associated problems</span>
          </div>
          <p className="mb-4 text-[11px] text-slate-600">
            Tags reflect community interview-signal, not official lists — AI-lab tags especially are approximate.
          </p>
          <div className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
            {byCompany.map((c) => (
              <div key={c.id}>
                <div className="mb-1 flex items-center justify-between text-xs">
                  <span className="flex items-center gap-1.5 text-slate-300">
                    <span className="h-2 w-2 rounded-full" style={{ background: c.color }} />
                    {c.label}
                    {c.group === 'ai' && (
                      <span className="rounded bg-slate-800 px-1 text-[9px] uppercase tracking-wide text-slate-500">AI</span>
                    )}
                  </span>
                  <span className="text-slate-500">
                    {c.done}/{c.total}
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${c.total ? (c.done / c.total) * 100 : 0}%`, background: c.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Backup & move devices */}
        <Card>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="text-sm font-medium text-slate-200">Backup &amp; move devices</div>
              <div className="text-xs text-slate-500">
                Progress lives only in this browser. Export a file to back it up or carry it to another machine.
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={exportData}
                className="flex items-center gap-1.5 rounded-lg border border-slate-700 px-3 py-1.5 text-sm text-slate-200 hover:bg-slate-800"
              >
                <Download className="h-4 w-4" /> Export
              </button>
              <button
                onClick={() => fileRef.current?.click()}
                className="flex items-center gap-1.5 rounded-lg border border-slate-700 px-3 py-1.5 text-sm text-slate-200 hover:bg-slate-800"
              >
                <Upload className="h-4 w-4" /> Import
              </button>
              <input ref={fileRef} type="file" accept="application/json" onChange={importData} className="hidden" />
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}

function ModeStat({ color, label, value }: { color: string; label: string; value: number }) {
  return (
    <div className="flex items-center gap-2">
      <span className="h-2.5 w-2.5 rounded-full" style={{ background: color }} />
      <span className="text-lg font-semibold text-slate-100">{value}</span>
      <span className="text-xs text-slate-500">{label}</span>
    </div>
  )
}

function Stat({
  icon: Icon,
  label,
  value,
  accent,
  to,
}: {
  icon: typeof TrendingUp
  label: string
  value: string | number
  accent: string
  to?: string
}) {
  const inner = (
    <>
      <Icon className={`h-8 w-8 ${accent}`} />
      <div>
        <div className="text-2xl font-semibold text-slate-100">{value}</div>
        <div className="text-xs text-slate-500">{label}</div>
      </div>
    </>
  )
  if (to) {
    return (
      <Link
        to={to}
        className="flex items-center gap-4 rounded-xl border border-slate-800 bg-slate-900/50 p-5 transition hover:border-slate-600 hover:bg-slate-900"
      >
        {inner}
      </Link>
    )
  }
  return <Card className="flex items-center gap-4">{inner}</Card>
}

function QuickAction({
  to,
  icon: Icon,
  title,
  desc,
  highlight,
}: {
  to: string
  icon: typeof TrendingUp
  title: string
  desc: string
  highlight?: boolean
}) {
  return (
    <Link
      to={to}
      className={`flex items-center gap-3 rounded-xl border p-4 transition ${
        highlight ? 'border-indigo-500/50 bg-indigo-500/10 hover:bg-indigo-500/15' : 'border-slate-800 bg-slate-900/40 hover:border-slate-600'
      }`}
    >
      <Icon className={`h-5 w-5 ${highlight ? 'text-indigo-300' : 'text-slate-400'}`} />
      <div>
        <div className="text-sm font-medium text-slate-100">{title}</div>
        <div className="text-xs text-slate-500">{desc}</div>
      </div>
    </Link>
  )
}
