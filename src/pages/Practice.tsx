import { useMemo, useState } from 'react'
import { ExternalLink, Lightbulb, Plus, Check } from 'lucide-react'
import { PROBLEMS, PATTERNS } from '../data/problems'
import { COMPANIES, COMPANY_BY_ID } from '../data/companyTags'
import type { Difficulty, ProblemStatus, SolveMode } from '../types'
import { useStore } from '../store/useStore'
import { PageHeader, DifficultyBadge, ConfidenceDots } from '../components/ui'

const MAX_DOTS = 5

function CompanyDots({ tags }: { tags?: string[] }) {
  if (!tags || tags.length === 0) return null
  const shown = tags.slice(0, MAX_DOTS)
  const extra = tags.length - shown.length
  return (
    <span
      className="flex shrink-0 items-center gap-1"
      title={tags.map((id) => COMPANY_BY_ID[id]?.label ?? id).join(', ')}
    >
      {shown.map((id) => (
        <span key={id} className="h-2 w-2 rounded-full" style={{ background: COMPANY_BY_ID[id]?.color }} />
      ))}
      {extra > 0 && <span className="text-[10px] leading-none text-slate-500">+{extra}</span>}
    </span>
  )
}

const STATUS_LABEL: Record<ProblemStatus, string> = {
  todo: 'To do',
  attempted: 'Attempted',
  solved: 'Solved',
}
const STATUS_ORDER: ProblemStatus[] = ['todo', 'attempted', 'solved']

const PLAN_TEMPLATE = `1. Brute force + its time/space:
2. Bottleneck (what's slow or repeated?):
3. Pattern / data structure that removes it:
4. Approach in steps:
   a.
   b.
   c.
5. Edge cases:`

const SOLVE_MODES: { mode: SolveMode; label: string; hint: string; className: string; active: string }[] = [
  { mode: 'cold', label: 'Solved cold', hint: 'Optimal, zero help — the only one that counts as interview-ready', className: 'text-emerald-300', active: 'bg-emerald-500/20 ring-1 ring-inset ring-emerald-500/40' },
  { mode: 'brute', label: 'Brute force', hint: 'You derived & coded a working brute force yourself, but needed help to optimize', className: 'text-sky-300', active: 'bg-sky-500/20 ring-1 ring-inset ring-sky-500/40' },
  { mode: 'hint', label: 'Needed a hint', hint: 'A nudge / the key idea got you there', className: 'text-amber-300', active: 'bg-amber-500/20 ring-1 ring-inset ring-amber-500/40' },
  { mode: 'read', label: 'Read solution', hint: 'Had to read the full solution — re-solve it soon', className: 'text-rose-300', active: 'bg-rose-500/20 ring-1 ring-inset ring-rose-500/40' },
]

export default function Practice() {
  const [pattern, setPattern] = useState<string>('All')
  const [difficulty, setDifficulty] = useState<Difficulty | 'All'>('All')
  const [company, setCompany] = useState<string>('All')
  const [openId, setOpenId] = useState<string | null>(null)
  const [revealed, setRevealed] = useState<Set<string>>(new Set())

  const progress = useStore((s) => s.progress)
  const reviews = useStore((s) => s.reviews)
  const setStatus = useStore((s) => s.setStatus)
  const setConfidence = useStore((s) => s.setConfidence)
  const setNotes = useStore((s) => s.setNotes)
  const setPlan = useStore((s) => s.setPlan)
  const logAttempt = useStore((s) => s.logAttempt)
  const setSolveMode = useStore((s) => s.setSolveMode)
  const ensureReview = useStore((s) => s.ensureReview)

  const filtered = useMemo(
    () =>
      PROBLEMS.filter(
        (p) =>
          (pattern === 'All' || p.pattern === pattern) &&
          (difficulty === 'All' || p.difficulty === difficulty) &&
          (company === 'All' || p.tags?.includes(company)),
      ),
    [pattern, difficulty, company],
  )

  const solvedCount = Object.values(progress).filter((p) => p.status === 'solved').length
  const coldCount = Object.values(progress).filter((p) => p.solveMode === 'cold').length

  return (
    <div>
      <PageHeader
        title="Practice"
        subtitle={`${coldCount} solved cold · ${solvedCount} solved total · of ${PROBLEMS.length} — only cold solves count`}
      />

      <div className="flex flex-wrap items-center gap-3 px-8 py-4">
        <select
          value={pattern}
          onChange={(e) => setPattern(e.target.value)}
          className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-sm text-slate-200"
        >
          <option>All</option>
          {PATTERNS.map((p) => (
            <option key={p}>{p}</option>
          ))}
        </select>
        <div className="flex gap-1">
          {(['All', 'Easy', 'Medium', 'Hard'] as const).map((d) => (
            <button
              key={d}
              onClick={() => setDifficulty(d)}
              className={`rounded-lg px-3 py-1.5 text-sm transition ${
                difficulty === d ? 'bg-indigo-500/20 text-indigo-300' : 'text-slate-400 hover:bg-slate-800'
              }`}
            >
              {d}
            </button>
          ))}
        </div>
        <select
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-sm text-slate-200"
          title="Filter to problems commonly associated with a company"
        >
          <option value="All">All companies</option>
          {COMPANIES.map((c) => (
            <option key={c.id} value={c.id}>
              {c.label}
            </option>
          ))}
        </select>
        <div className="ml-auto text-sm text-slate-500">{filtered.length} shown</div>
      </div>

      {/* Company legend, grouped */}
      <div className="space-y-1.5 px-8 pb-1">
        {(['bigtech', 'ai'] as const).map((grp) => (
          <div key={grp} className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-500">
            <span className="w-14 shrink-0 font-medium uppercase tracking-wide text-slate-600">
              {grp === 'bigtech' ? 'Big tech' : 'AI labs'}
            </span>
            {COMPANIES.filter((c) => c.group === grp).map((c) => (
              <button
                key={c.id}
                onClick={() => setCompany(company === c.id ? 'All' : c.id)}
                className={`flex items-center gap-1.5 transition hover:text-slate-300 ${
                  company === c.id ? 'text-slate-200' : ''
                }`}
              >
                <span className="h-2 w-2 rounded-full" style={{ background: c.color }} />
                {c.label}
              </button>
            ))}
          </div>
        ))}
      </div>
      <p className="px-8 pb-3 pt-1 text-[11px] text-slate-600">
        Company tags reflect community interview-signal, not official lists — AI-lab tags especially are
        approximate.
      </p>

      <div className="space-y-2 px-8 pb-12">
        {filtered.map((p) => {
          const prog = progress[p.id] ?? { status: 'todo' as ProblemStatus, confidence: 0, notes: '', attempts: 0 }
          const open = openId === p.id
          const tracked = Boolean(reviews[`problem:${p.id}`])
          return (
            <div key={p.id} className="rounded-xl border border-slate-800 bg-slate-900/40">
              <div className="flex items-center gap-3 px-4 py-3">
                <button
                  onClick={() => setStatus(p.id, prog.status === 'solved' ? 'todo' : 'solved')}
                  title="Toggle solved"
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md border transition ${
                    prog.status === 'solved'
                      ? 'border-emerald-500 bg-emerald-500/20 text-emerald-300'
                      : 'border-slate-600 text-transparent hover:border-slate-400'
                  }`}
                >
                  <Check className="h-4 w-4" />
                </button>

                <button onClick={() => setOpenId(open ? null : p.id)} className="min-w-0 flex-1 text-left">
                  <div className="flex min-w-0 items-center gap-2">
                    <span className="truncate font-medium text-slate-100">{p.title}</span>
                    <DifficultyBadge difficulty={p.difficulty} />
                    <CompanyDots tags={p.tags} />
                  </div>
                  <div className="mt-0.5 text-xs text-slate-500">
                    {p.pattern}
                    {prog.attempts > 0 && ` · ${prog.attempts} attempt${prog.attempts > 1 ? 's' : ''}`}
                    {prog.status !== 'todo' && ` · ${STATUS_LABEL[prog.status]}`}
                  </div>
                </button>

                <ConfidenceDots value={prog.confidence} onChange={(v) => setConfidence(p.id, v)} />
                <a
                  href={p.url}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-md p-1.5 text-slate-400 hover:bg-slate-800 hover:text-slate-200"
                  title="Open problem"
                >
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>

              {open && (
                <div className="space-y-3 border-t border-slate-800 px-4 py-4">
                  {/* Pseudocode-first scaffold: derive the plan in words BEFORE coding */}
                  <div className="rounded-lg border border-indigo-500/25 bg-indigo-500/5 p-3">
                    <div className="mb-1.5 flex items-center justify-between">
                      <span className="text-xs font-medium text-indigo-200">① Plan it first — in plain words, before any code</span>
                      {!prog.plan && (
                        <button
                          onClick={() => setPlan(p.id, PLAN_TEMPLATE)}
                          className="text-[11px] text-indigo-300 hover:text-indigo-200"
                        >
                          Use template
                        </button>
                      )}
                    </div>
                    <textarea
                      value={prog.plan ?? ''}
                      onChange={(e) => setPlan(p.id, e.target.value)}
                      placeholder={PLAN_TEMPLATE}
                      className="min-h-36 w-full rounded-lg border border-slate-700 bg-slate-950/60 p-3 font-mono text-[13px] leading-relaxed text-slate-200 placeholder:text-slate-600 focus:border-indigo-500 focus:outline-none"
                    />
                    <p className="mt-1.5 text-[11px] text-slate-500">
                      Derive the approach here first. Only open the problem to code once you can state the steps. Stuck on
                      step 2 or 3? Reveal the key idea below — that still counts as “Hint”, not “Cold”.
                    </p>
                  </div>

                  <button
                    onClick={() => setRevealed((s) => new Set(s).add(p.id))}
                    className="flex items-center gap-2 text-sm text-amber-300/90 hover:text-amber-200"
                  >
                    <Lightbulb className="h-4 w-4" />
                    {revealed.has(p.id) ? p.keyIdea : 'Reveal key idea'}
                  </button>

                  {/* Honest solve tracking — the habit that fixes "I just memorize solutions" */}
                  <div>
                    <div className="mb-1.5 text-xs font-medium text-slate-400">How did you solve it?</div>
                    <div className="flex flex-wrap gap-1.5">
                      {SOLVE_MODES.map((sm) => (
                        <button
                          key={sm.mode}
                          onClick={() => setSolveMode(p.id, sm.mode)}
                          title={sm.hint}
                          className={`rounded-lg px-3 py-1.5 text-xs transition ${sm.className} ${
                            prog.solveMode === sm.mode ? sm.active : 'bg-slate-950/60 hover:bg-slate-800'
                          }`}
                        >
                          {sm.label}
                        </button>
                      ))}
                    </div>
                    {(prog.solveMode === 'read' || prog.solveMode === 'hint' || prog.solveMode === 'brute') && (
                      <p className="mt-1.5 text-[11px] text-slate-500">
                        {prog.solveMode === 'brute'
                          ? 'Nice — you built it from scratch. Add to review and re-solve for the optimal in a few days.'
                          : 'Add this to your review deck and re-solve it from a blank screen in a few days.'}
                      </p>
                    )}
                  </div>

                  <div>
                    <div className="mb-1.5 text-xs font-medium text-slate-400">② Notes — after solving</div>
                    <textarea
                      value={prog.notes}
                      onChange={(e) => setNotes(p.id, e.target.value)}
                      placeholder="Gotchas, the complexity you landed on, what tripped you up, the trick to remember next time…"
                      className="min-h-20 w-full rounded-lg border border-slate-700 bg-slate-950/60 p-3 text-sm text-slate-200 placeholder:text-slate-600 focus:border-indigo-500 focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <div className="mr-2 flex gap-1 rounded-lg bg-slate-950/60 p-1">
                      {STATUS_ORDER.map((st) => (
                        <button
                          key={st}
                          onClick={() => setStatus(p.id, st)}
                          className={`rounded-md px-2.5 py-1 text-xs transition ${
                            prog.status === st ? 'bg-slate-700 text-slate-100' : 'text-slate-400 hover:text-slate-200'
                          }`}
                        >
                          {STATUS_LABEL[st]}
                        </button>
                      ))}
                    </div>
                    <button
                      onClick={() => logAttempt(p.id)}
                      className="rounded-lg border border-slate-700 px-3 py-1.5 text-xs text-slate-300 hover:bg-slate-800"
                    >
                      Log attempt
                    </button>
                    <button
                      onClick={() => ensureReview(p.id, 'problem')}
                      disabled={tracked}
                      className="flex items-center gap-1.5 rounded-lg border border-indigo-500/40 bg-indigo-500/10 px-3 py-1.5 text-xs text-indigo-300 hover:bg-indigo-500/20 disabled:cursor-default disabled:opacity-50"
                    >
                      {tracked ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                      {tracked ? 'In review deck' : 'Add to review'}
                    </button>
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
