import { useEffect, useState } from 'react'
import { getVideoBlob } from '../lib/idb'
import type { VideoRef } from '../types'

export function useVideoUrl(video: VideoRef | undefined) {
  const [url, setUrl] = useState<string | null>(video?.sampleUrl ?? null)

  useEffect(() => {
    let revoked: string | null = null
    let cancelled = false

    async function load() {
      if (!video) {
        setUrl(null)
        return
      }
      if (video.sampleUrl) {
        setUrl(video.sampleUrl)
        return
      }
      if (!video.blobKey) {
        setUrl(null)
        return
      }
      const blob = await getVideoBlob(video.blobKey)
      if (cancelled) return
      if (!blob) {
        setUrl(null)
        return
      }
      const objectUrl = URL.createObjectURL(blob)
      revoked = objectUrl
      setUrl(objectUrl)
    }

    void load()
    return () => {
      cancelled = true
      if (revoked) URL.revokeObjectURL(revoked)
    }
  }, [video, video?.blobKey, video?.sampleUrl])

  return url
}
