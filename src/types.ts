export const PLATFORM_IDS = [
  'youtube',
  'tiktok',
  'instagram',
  'x',
  'linkedin',
  'facebook',
] as const

export type PlatformId = (typeof PLATFORM_IDS)[number]

export type PostStatus = 'draft' | 'scheduled' | 'published' | 'failed'

export type AccountConnectionStatus = 'demo' | 'not_connected'

export interface PlatformCopy {
  title: string
  caption: string
}

export interface VideoRef {
  kind: 'sample' | 'upload'
  name: string
  sampleUrl?: string
  blobKey?: string
}

export interface SocialPost {
  id: string
  title: string
  caption: string
  hashtags: string[]
  platforms: PlatformId[]
  platformCopy: Partial<Record<PlatformId, PlatformCopy>>
  status: PostStatus
  scheduledFor: string | null
  publishedAt: string | null
  createdAt: string
  updatedAt: string
  video: VideoRef
  failureMessage?: string
}

export interface SocialAccount {
  platformId: PlatformId
  displayName: string
  handle: string
  status: AccountConnectionStatus
  note: string
}

export interface PublishResult {
  ok: false
  message: string
}
