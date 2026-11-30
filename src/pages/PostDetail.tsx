import { Link, useNavigate, useParams } from '../router'
import { PlatformPills } from '../components/PlatformMark'
import { StatusBadge } from '../components/StatusBadge'
import { VideoFrame } from '../components/VideoFrame'
import { useStudio } from '../context/StudioContext'
import { formatDateTime } from '../lib/dates'
import { formatHashtags } from '../lib/hashtags'
import { getAdapter } from '../platforms'

export function PostDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { posts, ready, deletePost, simulatePublishAttempt } = useStudio()
  const post = posts.find((item) => item.id === id)

  if (!ready) return <p className="muted">Loading…</p>
  if (!post) {
    return (
      <div className="stack">
        <h1>Post not found</h1>
        <Link to="/">Back to dashboard</Link>
      </div>
    )
  }

  const canEdit = post.status !== 'published'

  return (
    <div className="stack">
      <div className="page-head">
        <div>
          <p className="eyebrow">Post status</p>
          <h1>{post.title || 'Untitled post'}</h1>
        </div>
        <StatusBadge status={post.status} />
      </div>

      <div className="split">
        <VideoFrame video={post.video} />
        <div className="panel stack-sm">
          <p className="muted small">
            Created {formatDateTime(post.createdAt)} · Updated {formatDateTime(post.updatedAt)}
          </p>
          {post.scheduledFor ? <p>Scheduled for {formatDateTime(post.scheduledFor)}</p> : null}
          {post.publishedAt ? (
            <p>Logged as published {formatDateTime(post.publishedAt)} (demo only)</p>
          ) : null}
          <PlatformPills ids={post.platforms} />
          <p>{post.caption}</p>
          {post.hashtags.length ? <p className="hashtag-line">{formatHashtags(post.hashtags)}</p> : null}

          {post.status === 'failed' && post.failureMessage ? (
            <div className="fail-box">
              <strong>Why it failed</strong>
              <p>{post.failureMessage}</p>
            </div>
          ) : null}

          {post.status === 'published' ? (
            <p className="demo-note">
              This post is marked published so the dashboard looks complete. No video was
              uploaded to a social platform.
            </p>
          ) : null}

          <div className="btn-row">
            {canEdit ? (
              <Link className="btn primary" to={`/posts/${post.id}/edit`}>
                Edit
              </Link>
            ) : null}
            {post.status === 'draft' || post.status === 'scheduled' || post.status === 'failed' ? (
              <button
                type="button"
                className="btn"
                onClick={() => void simulatePublishAttempt(post)}
              >
                Try publish (demo)
              </button>
            ) : null}
            <button
              type="button"
              className="btn danger"
              onClick={async () => {
                if (!window.confirm('Delete this post from this browser?')) return
                await deletePost(post.id)
                navigate('/')
              }}
            >
              Delete
            </button>
          </div>
        </div>
      </div>

      <section>
        <h2>Platform versions</h2>
        <div className="preview-grid">
          {post.platforms.map((id) => {
            const adapter = getAdapter(id)
            const copy = post.platformCopy[id] ?? {
              title: post.title,
              caption: post.caption,
            }
            const preview = adapter.formatPreview(copy, post.hashtags)
            return (
              <article key={id} className="preview-card">
                <header>
                  <strong>{adapter.name}</strong>
                  <span className="muted small">{adapter.aspectHint}</span>
                </header>
                {preview.title ? <h3>{preview.title}</h3> : null}
                <p className="preview-body">{preview.body || 'No caption yet.'}</p>
                {preview.warnings.map((warning) => (
                  <p key={warning} className="warn-line">
                    {warning}
                  </p>
                ))}
              </article>
            )
          })}
        </div>
      </section>
    </div>
  )
}
