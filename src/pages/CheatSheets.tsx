import { useState } from 'react'
import { PageHeader } from '../components/ui'
import { DSA_SHEET, ML_SHEET, type Block } from '../data/cheatsheets'

type Tab = 'dsa' | 'ml'

export default function CheatSheets() {
  const [tab, setTab] = useState<Tab>('dsa')
  const blocks = tab === 'dsa' ? DSA_SHEET : ML_SHEET

  return (
    <div className="overflow-y-auto">
      <PageHeader
        title="Cheat Sheets"
        subtitle="Last-minute revision — skim this the morning of the interview"
        right={
          <div className="flex gap-1 rounded-lg bg-slate-900 p-1">
            <TabBtn active={tab === 'dsa'} onClick={() => setTab('dsa')}>
              DSA
            </TabBtn>
            <TabBtn active={tab === 'ml'} onClick={() => setTab('ml')}>
              ML / AI
            </TabBtn>
          </div>
        }
      />

      <div className="mx-auto max-w-4xl space-y-6 px-8 py-8">
        {blocks.map((b, i) => (
          <BlockView key={`${tab}-${i}`} block={b} />
        ))}
      </div>
    </div>
  )
}

function TabBtn({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={`rounded-md px-3 py-1 text-sm transition ${
        active ? 'bg-indigo-500/25 text-indigo-200' : 'text-slate-400 hover:text-slate-200'
      }`}
    >
      {children}
    </button>
  )
}

function BlockView({ block }: { block: Block }) {
  return (
    <section>
      <h2 className="mb-2.5 text-sm font-semibold text-slate-200">{block.title}</h2>

      {block.kind === 'table' && (
        <div className="overflow-x-auto rounded-xl border border-slate-800">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-slate-900/70 text-left text-xs uppercase tracking-wide text-slate-500">
                {block.cols.map((c) => (
                  <th key={c} className="px-3 py-2 font-medium">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, ri) => (
                <tr key={ri} className="border-t border-slate-800">
                  {row.map((cell, ci) => (
                    <td
                      key={ci}
                      className={`px-3 py-2 ${ci === 0 ? 'font-medium text-slate-200' : 'text-slate-400'}`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {block.kind === 'kv' && (
        <div className="divide-y divide-slate-800 rounded-xl border border-slate-800">
          {block.pairs.map(([k, v], i) => (
            <div key={i} className="grid gap-1 px-3 py-2 sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] sm:gap-4">
              <div className="text-sm font-medium text-slate-200">{k}</div>
              <div className="text-sm text-slate-400">{v}</div>
            </div>
          ))}
        </div>
      )}

      {block.kind === 'list' && (
        <ul className="space-y-1.5 rounded-xl border border-slate-800 bg-slate-900/40 p-4">
          {block.items.map((it, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400" />
              {it}
            </li>
          ))}
        </ul>
      )}

      {block.kind === 'code' && (
        <pre className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-950/70 p-4 font-mono text-xs leading-relaxed text-slate-200">
          {block.code}
        </pre>
      )}
    </section>
  )
}
