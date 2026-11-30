import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { seedAccounts, seedPosts } from '../data/seed'
import { deleteVideoBlob, saveVideoBlob } from '../lib/idb'
import { newId } from '../lib/hashtags'
import {
  hasSeeded,
  loadAccounts,
  loadPosts,
  markSeeded,
  saveAccounts,
  savePosts,
} from '../lib/storage'
import { getAdapter } from '../platforms'
import type { PlatformId, SocialAccount, SocialPost, VideoRef } from '../types'

interface StudioContextValue {
  ready: boolean
  posts: SocialPost[]
  accounts: SocialAccount[]
  savePost: (post: SocialPost) => void
  deletePost: (id: string) => Promise<void>
  attachVideo: (file: File) => Promise<VideoRef>
  simulatePublishAttempt: (post: SocialPost) => Promise<SocialPost>
}

const StudioContext = createContext<StudioContextValue | null>(null)

export function StudioProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false)
  const [posts, setPosts] = useState<SocialPost[]>([])
  const [accounts, setAccounts] = useState<SocialAccount[]>([])

  useEffect(() => {
    if (!hasSeeded() && !loadPosts()) {
      const seededPosts = seedPosts()
      const seededAccounts = seedAccounts()
      savePosts(seededPosts)
      saveAccounts(seededAccounts)
      markSeeded()
      setPosts(seededPosts)
      setAccounts(seededAccounts)
    } else {
      setPosts(loadPosts() ?? seedPosts())
      setAccounts(loadAccounts() ?? seedAccounts())
    }
    setReady(true)
  }, [])

  useEffect(() => {
    if (ready) savePosts(posts)
  }, [posts, ready])

  useEffect(() => {
    if (ready) saveAccounts(accounts)
  }, [accounts, ready])

  const savePost = useCallback((post: SocialPost) => {
    setPosts((current) => {
      const index = current.findIndex((item) => item.id === post.id)
      if (index === -1) return [post, ...current]
      const next = [...current]
      next[index] = post
      return next
    })
  }, [])

  const deletePost = useCallback(async (id: string) => {
    setPosts((current) => {
      const existing = current.find((post) => post.id === id)
      if (existing?.video.blobKey) {
        void deleteVideoBlob(existing.video.blobKey)
      }
      return current.filter((post) => post.id !== id)
    })
  }, [])

  const attachVideo = useCallback(async (file: File): Promise<VideoRef> => {
    const blobKey = newId('vid')
    await saveVideoBlob(blobKey, file)
    return { kind: 'upload', name: file.name, blobKey }
  }, [])

  const simulatePublishAttempt = useCallback(async (post: SocialPost) => {
    const results = await Promise.all(
      post.platforms.map((id) => getAdapter(id).publish()),
    )
    const message = results
      .map((result, index) => `${getAdapter(post.platforms[index]).name}: ${result.message}`)
      .join(' ')
    const failed: SocialPost = {
      ...post,
      status: 'failed',
      updatedAt: new Date().toISOString(),
      failureMessage: message,
    }
    savePost(failed)
    return failed
  }, [savePost])

  const value = useMemo(
    () => ({
      ready,
      posts,
      accounts,
      savePost,
      deletePost,
      attachVideo,
      simulatePublishAttempt,
    }),
    [ready, posts, accounts, savePost, deletePost, attachVideo, simulatePublishAttempt],
  )

  return <StudioContext.Provider value={value}>{children}</StudioContext.Provider>
}

export function useStudio() {
  const context = useContext(StudioContext)
  if (!context) throw new Error('useStudio must be used inside StudioProvider')
  return context
}

export function emptyPost(platforms: PlatformId[] = []): SocialPost {
  const now = new Date().toISOString()
  return {
    id: newId(),
    title: '',
    caption: '',
    hashtags: [],
    platforms,
    platformCopy: {},
    status: 'draft',
    scheduledFor: null,
    publishedAt: null,
    createdAt: now,
    updatedAt: now,
    video: { kind: 'sample', name: '' },
  }
}
