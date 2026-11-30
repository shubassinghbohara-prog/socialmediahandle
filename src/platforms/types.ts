import type { PlatformCopy, PlatformId, PublishResult } from '../types'

export interface PlatformPreview {
  title?: string
  body: string
  warnings: string[]
}

export interface PlatformAdapter {
  id: PlatformId
  name: string
  handlePlaceholder: string
  captionLimit: number
  titleLimit?: number
  titleRequired: boolean
  aspectHint: string
  color: string
  formatPreview: (copy: PlatformCopy, hashtags: string[]) => PlatformPreview
  /** Future real publishing lives here. Demo adapters never send to the network. */
  publish: () => Promise<PublishResult>
}
