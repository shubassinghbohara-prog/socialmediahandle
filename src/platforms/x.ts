import { joinCaption, notConfigured } from './helpers'
import type { PlatformAdapter } from './types'

export const xAdapter: PlatformAdapter = {
  id: 'x',
  name: 'X',
  handlePlaceholder: '@studio',
  captionLimit: 280,
  titleRequired: false,
  aspectHint: 'Square or landscape clips play inline.',
  color: '#e7e9ea',
  formatPreview(copy, hashtags) {
    const body = joinCaption(copy, hashtags)
    const warnings: string[] = []
    if (body.length > 280) {
      warnings.push(`Post text is ${body.length} characters; X typically allows 280.`)
    }
    return { body, warnings }
  },
  async publish() {
    return notConfigured('X')
  },
}
