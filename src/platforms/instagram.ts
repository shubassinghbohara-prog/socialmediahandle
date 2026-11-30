import { joinCaption, notConfigured } from './helpers'
import type { PlatformAdapter } from './types'

export const instagramAdapter: PlatformAdapter = {
  id: 'instagram',
  name: 'Instagram',
  handlePlaceholder: '@studio',
  captionLimit: 2200,
  titleRequired: false,
  aspectHint: 'Reels work best in vertical 9:16.',
  color: '#e11d48',
  formatPreview(copy, hashtags) {
    const body = joinCaption(copy, hashtags)
    const warnings: string[] = []
    if (body.length > 2200) warnings.push('Caption is over 2,200 characters.')
    if (hashtags.length > 30) warnings.push('Instagram allows up to 30 hashtags.')
    return { body, warnings }
  },
  async publish() {
    return notConfigured('Instagram')
  },
}
