import { useMemo } from 'react'
import { ExternalLink, Stethoscope, CheckCircle2, AlertTriangle, Circle } from 'lucide-react'
import { PROBLEMS } from '../data/problems'
import { DIAGNOSTIC_IDS } from '../data/diagnostic'
import { useStore } from '../store/useStore'
import { PageHeader, Card, DifficultyBadge } from '../components/ui'
import type { Problem, SolveMode } from '../types'

const byId = Object.fromEntries(PROBLEMS.map((p) => [p.id, p]))
const DIAG: Problem[] = DIAGNOSTIC_IDS.map((id) => byId[id]).filter(Boolean)

const MODES: { mode: SolveMode; label: string; cls: string; active: string }[] = [
  { mode: 'cold', label: 'Cold', cls: 'text-emerald-300', active: 'bg-emerald-500/20 ring-1 ring-inset ring-emerald-500/40' },
  { mode: 'brute', label: 'Brute', cls: 'text-sky-300', active: 'bg-sky-500/20 ring-1 ring-inset ring-sky-500/40' },
  { mode: 'hint', label: 'Hint', cls: 'text-amber-300', active: 'bg-amber-500/20 ring-1 ring-inset ring-amber-500/40' },
  { mode: 'read', label: 'Read', cls: 'text-rose-300', active: 'bg-rose-500/20 ring-1 ring-inset ring-rose-500/40' },
]

type Status = 'solid' | 'shaky' | 'weak' | 'todo'
const STATUS_META: Record<Status, { label: string; dot: string; text: string }> = {
  solid: { label: 'Solid', dot: 'bg-emerald-400', text: 'text-emerald-300' },
  shaky: { label: 'Shaky', dot: 'bg-amber-400', text: 'text-amber-300' },
  weak: { label: 'Needs work', dot: 'bg-rose-400', text: 'text-rose-300' },
  todo: { label: 'Not tested', dot: 'bg-slate-600', text: 'text-slate-500' },
}

function patternStatus(modes: (SolveMode | undefined)[]): Status {
  const attempted = modes.filter(Boolean) as SolveMode[]
  if (attempted.length === 0) return 'todo'
  if (attempted.includes('read')) return 'weak'
  if (attempted.includes('hint') || attempted.includes('brute')) return 'shaky'
  return 'solid'
}

export default function Diagnostic() {
  const progress = useStore((s) => s.progress)
  const setSolveMode = useStore((s) => s.setSolveMode)

  // Group diagnostic problems by pattern, preserving order of first appearance.
  const groups = useMemo(() => {
    const order: string[] = []
    const map: Record<string, Problem[]> = {}
    for (const p of DIAG) {
      if (!map[p.pattern]) {
        map[p.pattern] = []
        order.push(p.pattern)
      }
      map[p.pattern].push(p)
    }
    return order.map((pattern) => ({ pattern, problems: map[pattern] }))
  }, [])

  const coldCount = DIAG.filter((p) => progress[p.id]?.solveMode === 'cold').length
  const testedCount = DIAG.filter((p) => progress[p.id]?.solveMode).length
  const weakPatterns = groups
    .filter((g) => ['weak', 'shaky'].includes(patternStatus(g.problems.map((p) => progress[p.id]?.solveMode))))
    .map((g) => g.pattern)

  return (
    <div className="overflow-y-auto">
      <PageHeader
        title="Diagnostic"
        subtitle="Find out what you can actually reproduce cold — then study the gaps, not the whole set"
      />

      <div className="mx-auto max-w-3xl space-y-6 px-8 py-8">
        <Card className="border-indigo-500/30 bg-indigo-500/5">
          <div className="flex items-start gap-3">
            <Stethoscope className="mt-0.5 h-5 w-5 shrink-0 text-indigo-400" />
            <div className="space-y-2 text-sm text-slate-300">
              <p>
                For each problem, open it and try to solve it <span className="text-slate-100">from a blank screen — no peeking</span>{' '}
                (give it 30–40 min). Then mark it honestly:
              </p>
              <ul className="ml-1 space-y-1 text-xs text-slate-400">
                <li><span className="text-emerald-300">Cold</span> — solved it with zero help</li>
                <li><span className="text-amber-300">Hint</span> — got there after a nudge / the key idea</li>
                <li><span className="text-rose-300">Read</span> — had to read the solution</li>
              </ul>
              <p className="text-xs text-slate-500">
                Be brutal — the whole value is an honest map. "Read" isn't failure; it's exactly the data that tells you
                where to spend your time.
              </p>
            </div>
          </div>
        </Card>

        {/* Live map */}
        <Card>
          <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
            <span className="text-sm font-medium text-slate-200">Your map</span>
            <span className="text-xs text-slate-500">
              {coldCount} cold · {testedCount}/{DIAG.length} tested
            </span>
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-2 sm:grid-cols-3">
            {groups.map((g) => {
              const st = patternStatus(g.problems.map((p) => progress[p.id]?.solveMode))
              const m = STATUS_META[st]
              return (
                <div key={g.pattern} className="flex items-center gap-2 text-xs">
                  <span className={`h-2 w-2 shrink-0 rounded-full ${m.dot}`} />
                  <span className="flex-1 truncate text-slate-300">{g.pattern}</span>
                  <span className={m.text}>{m.label}</span>
                </div>
              )
            })}
          </div>
          {testedCount === DIAG.length && (
            <div className="mt-4 rounded-lg border border-slate-800 bg-slate-950/50 p-3 text-sm text-slate-300">
              {weakPatterns.length ? (
                <>
                  Done. Your real curriculum is the <span className="text-rose-300">Needs work</span> /{' '}
                  <span className="text-amber-300">Shaky</span> patterns:{' '}
                  <span className="text-slate-100">{weakPatterns.join(', ')}</span>. Everything else just needs light
                  spaced repetition — set your plan around those gaps.
                </>
              ) : (
                <>Every pattern came back solid — you’re past the fundamentals. Jump straight to mock interviews and harder problems.</>
              )}
            </div>
          )}
        </Card>

        {/* The set */}
        <div className="space-y-6">
          {groups.map((g) => {
            const st = patternStatus(g.problems.map((p) => progress[p.id]?.solveMode))
            const m = STATUS_META[st]
            const Icon = st === 'solid' ? CheckCircle2 : st === 'todo' ? Circle : AlertTriangle
            return (
              <div key={g.pattern}>
                <div className="mb-2 flex items-center gap-2">
                  <Icon className={`h-4 w-4 ${m.text}`} />
                  <span className="text-sm font-medium text-slate-200">{g.pattern}</span>
                  <span className={`text-xs ${m.text}`}>· {m.label}</span>
                </div>
                <div className="space-y-2">
                  {g.problems.map((p) => {
                    const mode = progress[p.id]?.solveMode
                    return (
                      <div key={p.id} className="flex flex-wrap items-center gap-3 rounded-lg border border-slate-800 bg-slate-900/40 px-3 py-2">
                        <a href={p.url} target="_blank" rel="noreferrer" className="flex min-w-0 flex-1 items-center gap-2 text-sm text-slate-200 hover:text-white">
                          <span className="truncate">{p.title}</span>
                          <DifficultyBadge difficulty={p.difficulty} />
                          <ExternalLink className="h-3.5 w-3.5 shrink-0 text-slate-500" />
                        </a>
                        <div className="flex gap-1">
                          {MODES.map((sm) => (
                            <button
                              key={sm.mode}
                              onClick={() => setSolveMode(p.id, sm.mode)}
                              className={`rounded-md px-2.5 py-1 text-xs transition ${sm.cls} ${
                                mode === sm.mode ? sm.active : 'bg-slate-950/60 hover:bg-slate-800'
                              }`}
                            >
                              {sm.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
