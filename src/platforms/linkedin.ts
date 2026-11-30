import { joinCaption, notConfigured } from './helpers'
import type { PlatformAdapter } from './types'

export const linkedinAdapter: PlatformAdapter = {
  id: 'linkedin',
  name: 'LinkedIn',
  handlePlaceholder: 'Studio page',
  captionLimit: 3000,
  titleRequired: false,
  aspectHint: 'Landscape or square video is most common in feed.',
  color: '#3b82f6',
  formatPreview(copy, hashtags) {
    const body = joinCaption(copy, hashtags)
    const warnings: string[] = []
    if (body.length > 3000) warnings.push('Post is over 3,000 characters.')
    return { body, warnings }
  },
  async publish() {
    return notConfigured('LinkedIn')
  },
}
