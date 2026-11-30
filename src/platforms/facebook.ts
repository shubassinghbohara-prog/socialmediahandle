import { joinCaption, notConfigured } from './helpers'
import type { PlatformAdapter } from './types'

export const facebookAdapter: PlatformAdapter = {
  id: 'facebook',
  name: 'Facebook',
  handlePlaceholder: 'Studio page',
  captionLimit: 63206,
  titleRequired: false,
  aspectHint: 'Feed videos work in landscape, square, or vertical.',
  color: '#60a5fa',
  formatPreview(copy, hashtags) {
    const body = joinCaption(copy, hashtags)
    return { body, warnings: [] }
  },
  async publish() {
    return notConfigured('Facebook')
  },
}
