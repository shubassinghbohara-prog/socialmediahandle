import { joinCaption, notConfigured } from './helpers'
import type { PlatformAdapter } from './types'

export const tiktokAdapter: PlatformAdapter = {
  id: 'tiktok',
  name: 'TikTok',
  handlePlaceholder: '@studio',
  captionLimit: 2200,
  titleRequired: false,
  aspectHint: 'Vertical 9:16 is the native format.',
  color: '#22d3ee',
  formatPreview(copy, hashtags) {
    const body = joinCaption(copy, hashtags)
    const warnings: string[] = []
    if (body.length > 2200) warnings.push('Caption is over 2,200 characters.')
    return { body, warnings }
  },
  async publish() {
    return notConfigured('TikTok')
  },
}
