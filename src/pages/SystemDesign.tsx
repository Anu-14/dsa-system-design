import { useCallback, useState } from 'react'
import {
  ReactFlow,
  ReactFlowProvider,
  Background,
  Controls,
  MiniMap,
  addEdge,
  useNodesState,
  useEdgesState,
  MarkerType,
  type Connection,
  type Edge,
  type Node,
} from '@xyflow/react'
import { Trash2, Save, FolderOpen, Plus, CheckSquare, Square, ChevronDown } from 'lucide-react'
import ComponentNode from '../components/ComponentNode'
import { CHALLENGES } from '../data/designChallenges'
import { useStore } from '../store/useStore'

const nodeTypes = { component: ComponentNode }

const PALETTE = [
  { kind: 'Client', color: '#818cf8', sublabel: 'Web / Mobile' },
  { kind: 'CDN', color: '#22d3ee', sublabel: 'Edge cache' },
  { kind: 'Load Balancer', color: '#34d399', sublabel: 'Round-robin' },
  { kind: 'API Server', color: '#60a5fa', sublabel: 'Stateless' },
  { kind: 'Cache', color: '#f472b6', sublabel: 'Redis' },
  { kind: 'Database', color: '#fbbf24', sublabel: 'SQL / NoSQL' },
  { kind: 'Message Queue', color: '#a78bfa', sublabel: 'Kafka / SQS' },
  { kind: 'Worker', color: '#fb923c', sublabel: 'Async jobs' },
  { kind: 'Object Store', color: '#2dd4bf', sublabel: 'S3 / blobs' },
  { kind: 'Search Index', color: '#f87171', sublabel: 'Elasticsearch' },
  // ML / AI building blocks
  { kind: 'LLM', color: '#c084fc', sublabel: 'Generation' },
  { kind: 'Vector DB', color: '#38bdf8', sublabel: 'ANN search' },
  { kind: 'Embedding Model', color: '#5eead4', sublabel: 'Text → vector' },
  { kind: 'Feature Store', color: '#facc15', sublabel: 'Train/serve' },
  { kind: 'Model Server', color: '#4ade80', sublabel: 'Inference' },
  { kind: 'Training Pipeline', color: '#fb7185', sublabel: 'Retrain' },
  { kind: 'Reranker', color: '#a3e635', sublabel: 'Cross-encoder' },
]

let idCounter = 1
const nextId = () => `n${idCounter++}`

function Canvas() {
  const [nodes, setNodes, onNodesChange] = useNodesState<Node>([])
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>([])
  const [name, setName] = useState('My design')
  const [openChallenge, setOpenChallenge] = useState<string | null>(CHALLENGES[0].id)
  const [checked, setChecked] = useState<Set<string>>(new Set())

  const designs = useStore((s) => s.designs)
  const saveDesign = useStore((s) => s.saveDesign)
  const deleteDesign = useStore((s) => s.deleteDesign)

  const onConnect = useCallback(
    (c: Connection) =>
      setEdges((eds) =>
        addEdge({ ...c, animated: true, markerEnd: { type: MarkerType.ArrowClosed }, style: { stroke: '#64748b' } }, eds),
      ),
    [setEdges],
  )

  const addComponent = useCallback(
    (kind: string, color: string, sublabel: string) => {
      const node: Node = {
        id: nextId(),
        type: 'component',
        position: { x: 120 + Math.random() * 320, y: 80 + Math.random() * 260 },
        data: { label: kind, color, sublabel },
      }
      setNodes((nds) => [...nds, node])
    },
    [setNodes],
  )

  const save = () => {
    if (!name.trim()) return
    saveDesign(name.trim(), nodes, edges)
  }

  const load = (key: string) => {
    const d = designs[key]
    if (!d) return
    setName(key)
    setNodes(d.nodes as Node[])
    setEdges(d.edges as Edge[])
  }

  const clear = () => {
    setNodes([])
    setEdges([])
  }

  const savedNames = Object.keys(designs)

  return (
    <div className="flex h-full">
      {/* Left rail: palette + challenges */}
      <div className="flex w-64 shrink-0 flex-col overflow-y-auto border-r border-slate-800 bg-slate-950/40">
        <div className="p-4">
          <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">Components</div>
          <div className="grid grid-cols-2 gap-2">
            {PALETTE.map((c) => (
              <button
                key={c.kind}
                onClick={() => addComponent(c.kind, c.color, c.sublabel)}
                className="flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/60 px-2 py-2 text-left text-xs text-slate-200 transition hover:border-slate-600"
              >
                <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: c.color }} />
                <span className="truncate">{c.kind}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="border-t border-slate-800 p-4">
          <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">Challenges</div>
          <div className="space-y-1.5">
            {CHALLENGES.map((ch) => {
              const open = openChallenge === ch.id
              return (
                <div key={ch.id} className="rounded-lg border border-slate-800 bg-slate-900/40">
                  <button
                    onClick={() => setOpenChallenge(open ? null : ch.id)}
                    className="flex w-full items-center justify-between px-3 py-2 text-left text-xs font-medium text-slate-200"
                  >
                    {ch.title}
                    <ChevronDown className={`h-3.5 w-3.5 text-slate-500 transition ${open ? 'rotate-180' : ''}`} />
                  </button>
                  {open && (
                    <div className="border-t border-slate-800 px-3 py-2">
                      <p className="mb-2 text-[11px] leading-snug text-slate-400">{ch.prompt}</p>
                      <ul className="space-y-1">
                        {ch.checklist.map((item) => {
                          const k = `${ch.id}:${item}`
                          const done = checked.has(k)
                          return (
                            <li key={k}>
                              <button
                                onClick={() =>
                                  setChecked((s) => {
                                    const n = new Set(s)
                                    n.has(k) ? n.delete(k) : n.add(k)
                                    return n
                                  })
                                }
                                className="flex items-start gap-1.5 text-left text-[11px] text-slate-300"
                              >
                                {done ? (
                                  <CheckSquare className="mt-0.5 h-3 w-3 shrink-0 text-emerald-400" />
                                ) : (
                                  <Square className="mt-0.5 h-3 w-3 shrink-0 text-slate-600" />
                                )}
                                <span className={done ? 'text-slate-500 line-through' : ''}>{item}</span>
                              </button>
                            </li>
                          )
                        })}
                      </ul>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Canvas */}
      <div className="relative flex-1">
        <div className="absolute left-3 top-3 z-10 flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-950/80 p-1.5 backdrop-blur">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-40 rounded-md bg-slate-900 px-2 py-1 text-sm text-slate-100 focus:outline-none"
            placeholder="Design name"
          />
          <button onClick={save} className="flex items-center gap-1 rounded-md bg-indigo-500 px-2.5 py-1 text-xs text-white hover:bg-indigo-400">
            <Save className="h-3.5 w-3.5" /> Save
          </button>
          {savedNames.length > 0 && (
            <div className="group relative">
              <button className="flex items-center gap-1 rounded-md border border-slate-700 px-2.5 py-1 text-xs text-slate-300 hover:bg-slate-800">
                <FolderOpen className="h-3.5 w-3.5" /> Load
              </button>
              <div className="invisible absolute left-0 top-full z-20 mt-1 w-48 rounded-lg border border-slate-800 bg-slate-950 p-1 opacity-0 shadow-xl transition group-hover:visible group-hover:opacity-100">
                {savedNames.map((n) => (
                  <div key={n} className="flex items-center justify-between rounded px-1 hover:bg-slate-800">
                    <button onClick={() => load(n)} className="flex-1 truncate px-1 py-1 text-left text-xs text-slate-200">
                      {n}
                    </button>
                    <button onClick={() => deleteDesign(n)} className="p-1 text-slate-500 hover:text-rose-400">
                      <Trash2 className="h-3 w-3" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
          <button onClick={clear} className="flex items-center gap-1 rounded-md border border-slate-700 px-2.5 py-1 text-xs text-slate-300 hover:bg-slate-800">
            <Plus className="h-3.5 w-3.5 rotate-45" /> Clear
          </button>
        </div>

        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          nodeTypes={nodeTypes}
          fitView
          proOptions={{ hideAttribution: true }}
        >
          <Background color="#1e293b" gap={20} />
          <Controls className="!border-slate-700 !bg-slate-900 [&_button]:!border-slate-700 [&_button]:!bg-slate-800 [&_button]:!fill-slate-300" />
          <MiniMap
            pannable
            zoomable
            nodeColor={(n) => ((n.data as { color?: string })?.color ?? '#475569')}
            maskColor="rgba(2,6,23,0.7)"
            className="!bg-slate-900"
          />
        </ReactFlow>

        {nodes.length === 0 && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <p className="text-sm text-slate-600">Add components from the left, then drag between handles to connect them.</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default function SystemDesign() {
  return (
    <ReactFlowProvider>
      <Canvas />
    </ReactFlowProvider>
  )
}
