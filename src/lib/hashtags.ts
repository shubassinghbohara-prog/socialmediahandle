export function parseHashtags(input: string): string[] {
  return input
    .split(/[\s,]+/)
    .map((tag) => tag.replace(/^#+/, '').trim())
    .filter(Boolean)
}

export function formatHashtags(tags: string[]): string {
  return tags.map((tag) => `#${tag.replace(/^#+/, '')}`).join(' ')
}

export function newId(prefix = 'post'): string {
  return `${prefix}_${crypto.randomUUID()}`
}
