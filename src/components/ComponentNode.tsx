import { Handle, Position, type NodeProps } from '@xyflow/react'

export interface ComponentData {
  label: string
  color: string
  sublabel?: string
  [key: string]: unknown
}

/**
 * A system-design building block. Target handles on top/left, source handles on
 * bottom/right, so you can wire components in any direction.
 */
export default function ComponentNode({ data, selected }: NodeProps) {
  const d = data as ComponentData
  return (
    <div
      className="min-w-32 rounded-lg border px-3 py-2 text-center shadow-lg backdrop-blur"
      style={{
        borderColor: d.color,
        background: `${d.color}22`,
        boxShadow: selected ? `0 0 0 2px ${d.color}` : undefined,
      }}
    >
      <Handle type="target" position={Position.Top} id="t" style={{ background: d.color }} />
      <Handle type="target" position={Position.Left} id="l" style={{ background: d.color }} />
      <div className="text-sm font-medium text-slate-100">{d.label}</div>
      {d.sublabel && <div className="text-[10px] text-slate-400">{d.sublabel}</div>}
      <Handle type="source" position={Position.Right} id="r" style={{ background: d.color }} />
      <Handle type="source" position={Position.Bottom} id="b" style={{ background: d.color }} />
    </div>
  )
}
