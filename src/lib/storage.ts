import type { SocialAccount, SocialPost } from '../types'

const POSTS_KEY = 'social-studio.posts'
const ACCOUNTS_KEY = 'social-studio.accounts'
const SEEDED_KEY = 'social-studio.seeded'

export function loadPosts(): SocialPost[] | null {
  const raw = localStorage.getItem(POSTS_KEY)
  if (!raw) return null
  try {
    return JSON.parse(raw) as SocialPost[]
  } catch {
    return null
  }
}

export function savePosts(posts: SocialPost[]): void {
  localStorage.setItem(POSTS_KEY, JSON.stringify(posts))
}

export function loadAccounts(): SocialAccount[] | null {
  const raw = localStorage.getItem(ACCOUNTS_KEY)
  if (!raw) return null
  try {
    return JSON.parse(raw) as SocialAccount[]
  } catch {
    return null
  }
}

export function saveAccounts(accounts: SocialAccount[]): void {
  localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts))
}

export function hasSeeded(): boolean {
  return localStorage.getItem(SEEDED_KEY) === '1'
}

export function markSeeded(): void {
  localStorage.setItem(SEEDED_KEY, '1')
}
