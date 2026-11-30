import { joinCaption, notConfigured } from './helpers'
import type { PlatformAdapter } from './types'

export const youtubeAdapter: PlatformAdapter = {
  id: 'youtube',
  name: 'YouTube',
  handlePlaceholder: '@yourchannel',
  captionLimit: 5000,
  titleLimit: 100,
  titleRequired: true,
  aspectHint: 'Landscape 16:9 is preferred for the main player.',
  color: '#ef4444',
  formatPreview(copy, hashtags) {
    const body = joinCaption(copy, hashtags)
    const warnings: string[] = []
    if (!copy.title.trim()) warnings.push('YouTube needs a title.')
    if (copy.title.length > 100) warnings.push('Title is over 100 characters.')
    if (body.length > 5000) warnings.push('Description is over 5,000 characters.')
    return { title: copy.title || 'Untitled video', body, warnings }
  },
  async publish() {
    return notConfigured('YouTube')
  },
}
