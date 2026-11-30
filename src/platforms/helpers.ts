import type { PlatformCopy } from '../types'

export function joinCaption(copy: PlatformCopy, hashtags: string[]): string {
  const tags = hashtags
    .map((tag) => (tag.startsWith('#') ? tag : `#${tag}`))
    .join(' ')
  return [copy.caption.trim(), tags].filter(Boolean).join('\n\n')
}

export function notConfigured(platformName: string): {
  ok: false
  message: string
} {
  return {
    ok: false,
    message: `${platformName} publishing is not configured yet. This demo never sends posts to ${platformName}. Add credentials in this adapter when you are ready to connect a real account.`,
  }
}
