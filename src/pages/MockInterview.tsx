import { useRef, useState, useEffect } from 'react'
import { Send, Code2, Network, Brain, Boxes, RotateCcw, AlertTriangle } from 'lucide-react'
import { PageHeader } from '../components/ui'
import type { InterviewMessage } from '../types'

type Mode = 'dsa' | 'system-design' | 'ml' | 'ml-design'

const MODES: { id: Mode; label: string; desc: string; icon: typeof Code2 }[] = [
  { id: 'dsa', label: 'DSA Coding', desc: 'Algorithms & data structures', icon: Code2 },
  { id: 'system-design', label: 'System Design', desc: 'Architecture & scale', icon: Network },
  { id: 'ml', label: 'ML / AI Concepts', desc: 'ML, LLMs & RAG depth', icon: Brain },
  { id: 'ml-design', label: 'ML System Design', desc: 'Recsys, RAG, serving', icon: Boxes },
]

const INTROS: Record<Mode, string> = {
  dsa: "Start a DSA coding interview. Ask me one problem to begin — I'll think out loud and share my approach before coding.",
  'system-design':
    'Start a system design interview. Give me a system to design and begin with the requirements-gathering phase.',
  ml: 'Start an AI/ML engineer interview covering ML fundamentals, LLMs, and RAG. Ask me one question to begin.',
  'ml-design':
    'Start an ML system design interview. Give me an ML system to design and begin with the problem-framing and requirements phase.',
}

const MODE_LABEL: Record<Mode, string> = {
  dsa: 'DSA',
  'system-design': 'system design',
  ml: 'ML / AI',
  'ml-design': 'ML system design',
}

export default function MockInterview() {
  const [mode, setMode] = useState<Mode>('dsa')
  const [messages, setMessages] = useState<InterviewMessage[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [started, setStarted] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, loading])

  async function send(history: InterviewMessage[]) {
    setLoading(true)
    setError(null)
    try {
      const res = await fetch('/api/interview', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mode, messages: history }),
      })
      if (!res.ok) {
        const body = await res.json().catch(() => ({}))
        throw new Error(body.detail || `Server responded ${res.status}`)
      }
      const data = await res.json()
      setMessages([...history, { role: 'assistant', content: data.reply }])
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e)
      setError(
        msg.includes('Failed to fetch') || msg.includes('NetworkError')
          ? "Can't reach the interview server. Start the backend (see README) — the rest of the app works without it."
          : msg,
      )
    } finally {
      setLoading(false)
    }
  }

  function start() {
    const history: InterviewMessage[] = [{ role: 'user', content: INTROS[mode] }]
    setMessages(history)
    setStarted(true)
    send(history)
  }

  function submit() {
    const text = input.trim()
    if (!text || loading) return
    const history = [...messages, { role: 'user' as const, content: text }]
    setMessages(history)
    setInput('')
    send(history)
  }

  function reset() {
    setMessages([])
    setStarted(false)
    setError(null)
    setInput('')
  }

  return (
    <div className="flex h-full flex-col">
      <PageHeader
        title="Mock Interview"
        subtitle="An AI interviewer asks questions, probes your reasoning, and gives feedback"
        right={
          started ? (
            <button
              onClick={reset}
              className="flex items-center gap-1.5 rounded-lg border border-slate-700 px-3 py-1.5 text-sm text-slate-300 hover:bg-slate-800"
            >
              <RotateCcw className="h-4 w-4" /> New session
            </button>
          ) : undefined
        }
      />

      {!started ? (
        <div className="flex flex-1 items-center justify-center p-8">
          <div className="w-full max-w-md">
            <div className="mb-4 grid grid-cols-2 gap-3">
              {MODES.map((m) => (
                <ModeButton
                  key={m.id}
                  active={mode === m.id}
                  onClick={() => setMode(m.id)}
                  icon={m.icon}
                  label={m.label}
                  desc={m.desc}
                />
              ))}
            </div>
            <button
              onClick={start}
              className="w-full rounded-xl bg-indigo-500 py-3 font-medium text-white transition hover:bg-indigo-400"
            >
              Start {MODE_LABEL[mode]} interview
            </button>
            <p className="mt-3 text-center text-xs text-slate-500">
              Requires the backend running with an API key (Gemini or Anthropic). See the README.
            </p>
          </div>
        </div>
      ) : (
        <>
          <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto px-8 py-6">
            {messages.slice(1).map((m, i) => (
              <Bubble key={i} message={m} />
            ))}
            {loading && (
              <div className="flex gap-1 px-1 text-slate-500">
                <Dot /> <Dot delay="0.15s" /> <Dot delay="0.3s" />
              </div>
            )}
            {error && (
              <div className="flex items-start gap-2 rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-sm text-amber-200">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}
          </div>

          <div className="border-t border-slate-800 p-4">
            <div className="mx-auto flex max-w-3xl items-end gap-2">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault()
                    submit()
                  }
                }}
                placeholder="Type your answer… (Enter to send, Shift+Enter for newline)"
                rows={1}
                className="max-h-40 flex-1 resize-none rounded-xl border border-slate-700 bg-slate-900 p-3 text-sm text-slate-100 placeholder:text-slate-600 focus:border-indigo-500 focus:outline-none"
              />
              <button
                onClick={submit}
                disabled={loading || !input.trim()}
                className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-500 text-white transition hover:bg-indigo-400 disabled:opacity-40"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

function ModeButton({
  active,
  onClick,
  icon: Icon,
  label,
  desc,
}: {
  active: boolean
  onClick: () => void
  icon: typeof Code2
  label: string
  desc: string
}) {
  return (
    <button
      onClick={onClick}
      className={`rounded-xl border p-4 text-left transition ${
        active ? 'border-indigo-500 bg-indigo-500/10' : 'border-slate-700 hover:border-slate-600'
      }`}
    >
      <Icon className={`mb-2 h-5 w-5 ${active ? 'text-indigo-300' : 'text-slate-400'}`} />
      <div className="text-sm font-medium text-slate-100">{label}</div>
      <div className="text-xs text-slate-500">{desc}</div>
    </button>
  )
}

function Bubble({ message }: { message: InterviewMessage }) {
  const isUser = message.role === 'user'
  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`max-w-[80%] whitespace-pre-wrap rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
          isUser ? 'bg-indigo-500 text-white' : 'bg-slate-800 text-slate-100'
        }`}
      >
        {message.content}
      </div>
    </div>
  )
}

function Dot({ delay = '0s' }: { delay?: string }) {
  return (
    <span
      className="h-2 w-2 animate-bounce rounded-full bg-slate-600"
      style={{ animationDelay: delay }}
    />
  )
}
