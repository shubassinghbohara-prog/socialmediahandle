import { useVideoUrl } from '../hooks/useVideoUrl'
import type { VideoRef } from '../types'

export function VideoFrame({
  video,
  compact = false,
}: {
  video: VideoRef
  compact?: boolean
}) {
  const url = useVideoUrl(video)

  return (
    <div className={`video-frame ${compact ? 'compact' : ''}`}>
      {url ? (
        <video src={url} controls playsInline preload="metadata" />
      ) : (
        <div className="video-empty">
          <span>No video yet</span>
          <small>Upload a clip or keep working from a sample file.</small>
        </div>
      )}
      {video.name ? <p className="video-name">{video.name}</p> : null}
    </div>
  )
}
