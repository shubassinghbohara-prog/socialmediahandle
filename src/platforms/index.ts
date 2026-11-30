import type { PlatformId } from '../types'
import { facebookAdapter } from './facebook'
import { instagramAdapter } from './instagram'
import { linkedinAdapter } from './linkedin'
import { tiktokAdapter } from './tiktok'
import type { PlatformAdapter } from './types'
import { xAdapter } from './x'
import { youtubeAdapter } from './youtube'

export type { PlatformAdapter, PlatformPreview } from './types'

export const adapters: Record<PlatformId, PlatformAdapter> = {
  youtube: youtubeAdapter,
  tiktok: tiktokAdapter,
  instagram: instagramAdapter,
  x: xAdapter,
  linkedin: linkedinAdapter,
  facebook: facebookAdapter,
}

export const adapterList = Object.values(adapters)

export function getAdapter(id: PlatformId): PlatformAdapter {
  return adapters[id]
}
