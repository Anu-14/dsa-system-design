import type { ReactNode } from 'react'
import type { Difficulty } from '../types'

export function PageHeader({ title, subtitle, right }: { title: string; subtitle?: string; right?: ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-slate-800 px-8 py-6">
      <div>
        <h1 className="text-xl font-semibold text-slate-100">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-slate-400">{subtitle}</p>}
      </div>
      {right}
    </div>
  )
}

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-xl border border-slate-800 bg-slate-900/50 p-5 ${className}`}>{children}</div>
  )
}

const diffStyles: Record<Difficulty, string> = {
  Easy: 'bg-emerald-500/15 text-emerald-300 ring-emerald-500/30',
  Medium: 'bg-amber-500/15 text-amber-300 ring-amber-500/30',
  Hard: 'bg-rose-500/15 text-rose-300 ring-rose-500/30',
}

export function DifficultyBadge({ difficulty }: { difficulty: Difficulty }) {
  return (
    <span className={`rounded-md px-2 py-0.5 text-xs font-medium ring-1 ring-inset ${diffStyles[difficulty]}`}>
      {difficulty}
    </span>
  )
}

export function ConfidenceDots({ value, onChange }: { value: number; onChange?: (v: number) => void }) {
  return (
    <div className="flex items-center gap-1" title={`Confidence: ${value}/5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          onClick={() => onChange?.(n === value ? 0 : n)}
          className={`h-2.5 w-2.5 rounded-full transition ${
            n <= value ? 'bg-indigo-400' : 'bg-slate-700 hover:bg-slate-600'
          } ${onChange ? 'cursor-pointer' : 'cursor-default'}`}
        />
      ))}
    </div>
  )
}
