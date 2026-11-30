import type { CSSProperties } from 'react'
import { getAdapter } from '../platforms'
import type { PlatformId } from '../types'

const glyphs: Record<PlatformId, string> = {
  youtube: '▶',
  tiktok: '♪',
  instagram: '◎',
  x: '𝕏',
  linkedin: 'in',
  facebook: 'f',
}

export function PlatformMark({
  id,
  size = 'md',
}: {
  id: PlatformId
  size?: 'sm' | 'md'
}) {
  const adapter = getAdapter(id)
  return (
    <span
      className={`platform-mark ${size}`}
      style={{ '--mark': adapter.color } as CSSProperties}
      title={adapter.name}
    >
      {glyphs[id]}
    </span>
  )
}

export function PlatformPills({ ids }: { ids: PlatformId[] }) {
  if (!ids.length) return <span className="muted">No platforms</span>
  return (
    <span className="pill-row">
      {ids.map((id) => (
        <span key={id} className="pill">
          <PlatformMark id={id} size="sm" />
          {getAdapter(id).name}
        </span>
      ))}
    </span>
  )
}
