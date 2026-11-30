import { Link } from '../router'
import { formatDateTime } from '../lib/dates'
import type { SocialPost } from '../types'
import { PlatformPills } from './PlatformMark'
import { StatusBadge } from './StatusBadge'
import { VideoFrame } from './VideoFrame'

export function PostCard({ post }: { post: SocialPost }) {
  const when =
    post.status === 'scheduled'
      ? `Goes out ${formatDateTime(post.scheduledFor)}`
      : post.status === 'published'
        ? `Logged as published ${formatDateTime(post.publishedAt)}`
        : post.status === 'failed'
          ? 'Needs attention'
          : `Updated ${formatDateTime(post.updatedAt)}`

  return (
    <article className="post-card">
      <VideoFrame video={post.video} compact />
      <div className="post-card-body">
        <div className="post-card-top">
          <StatusBadge status={post.status} />
          <span className="muted small">{when}</span>
        </div>
        <h3>
          <Link to={`/posts/${post.id}`}>{post.title || 'Untitled post'}</Link>
        </h3>
        <p className="clamp">{post.caption}</p>
        <PlatformPills ids={post.platforms} />
        {post.status === 'failed' && post.failureMessage ? (
          <p className="fail-note">{post.failureMessage}</p>
        ) : null}
        <div className="card-actions">
          <Link className="text-link" to={`/posts/${post.id}`}>
            Open
          </Link>
          {post.status === 'draft' || post.status === 'scheduled' || post.status === 'failed' ? (
            <Link className="text-link" to={`/posts/${post.id}/edit`}>
              Edit
            </Link>
          ) : null}
        </div>
      </div>
    </article>
  )
}
