import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from '../router'
import { PlatformMark } from '../components/PlatformMark'
import { VideoFrame } from '../components/VideoFrame'
import { emptyPost, useStudio } from '../context/StudioContext'
import { toDatetimeLocal } from '../lib/dates'
import { formatHashtags, parseHashtags } from '../lib/hashtags'
import { adapterList, getAdapter } from '../platforms'
import type { PlatformCopy, PlatformId, SocialPost, VideoRef } from '../types'

export function CreatePost() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { posts, ready, savePost, attachVideo } = useStudio()
  const existing = id ? posts.find((post) => post.id === id) : undefined
  const [post, setPost] = useState<SocialPost>(existing ?? emptyPost())
  const [hashtagText, setHashtagText] = useState(formatHashtags(existing?.hashtags ?? []))
  const [scheduleAt, setScheduleAt] = useState(toDatetimeLocal(existing?.scheduledFor ?? null))
  const [activePlatform, setActivePlatform] = useState<PlatformId | null>(
    existing?.platforms[0] ?? null,
  )
  const [notice, setNotice] = useState<string | null>(null)
  const sampleVideos = useMemo(() => {
    const unique = new Map<string, VideoRef>()
    posts.forEach(({ video }) => {
      if (video.kind === 'sample' && video.sampleUrl) {
        unique.set(`${video.name}:${video.sampleUrl}`, video)
      }
    })
    return [...unique.entries()]
  }, [posts])

  useEffect(() => {
    if (!ready) return
    if (id && existing) {
      setPost(existing)
      setHashtagText(formatHashtags(existing.hashtags))
      setScheduleAt(toDatetimeLocal(existing.scheduledFor))
      setActivePlatform(existing.platforms[0] ?? null)
    }
    if (id && ready && !existing) {
      setNotice('That post was not found. Starting a new draft.')
    }
  }, [id, existing, ready])

  function update<K extends keyof SocialPost>(key: K, value: SocialPost[K]) {
    setPost((current) => ({ ...current, [key]: value }))
  }

  function togglePlatform(platformId: PlatformId) {
    const alreadyOn = post.platforms.includes(platformId)
    setPost((current) => {
      const selected = current.platforms.includes(platformId)
      const platforms = selected
        ? current.platforms.filter((item) => item !== platformId)
        : [...current.platforms, platformId]
      const platformCopy = { ...current.platformCopy }
      if (!selected && !platformCopy[platformId]) {
        platformCopy[platformId] = {
          title: current.title,
          caption: current.caption,
        }
      }
      return { ...current, platforms, platformCopy }
    })
    setActivePlatform((current) => {
      if (!alreadyOn) return platformId
      if (current !== platformId) return current
      return post.platforms.filter((item) => item !== platformId)[0] ?? null
    })
  }

  function setPlatformCopy(platformId: PlatformId, patch: Partial<PlatformCopy>) {
    setPost((current) => ({
      ...current,
      platformCopy: {
        ...current.platformCopy,
        [platformId]: {
          title: current.platformCopy[platformId]?.title ?? current.title,
          caption: current.platformCopy[platformId]?.caption ?? current.caption,
          ...patch,
        },
      },
    }))
  }

  function persist(status: 'draft' | 'scheduled') {
    const hashtags = parseHashtags(hashtagText)
    if (!post.platforms.length) {
      setNotice('Choose at least one destination platform.')
      return
    }
    if (status === 'scheduled') {
      if (!scheduleAt) {
        setNotice('Pick a date and time to schedule this post.')
        return
      }
      if (new Date(scheduleAt).getTime() <= Date.now()) {
        setNotice('Schedule time needs to be in the future.')
        return
      }
    }
    const next: SocialPost = {
      ...post,
      hashtags,
      title: post.title.trim() || 'Untitled post',
      caption: post.caption.trim(),
      status,
      scheduledFor: status === 'scheduled' ? new Date(scheduleAt).toISOString() : null,
      publishedAt: null,
      failureMessage: undefined,
      updatedAt: new Date().toISOString(),
    }
    savePost(next)
    navigate(`/posts/${next.id}`)
  }

  const activeCopy = activePlatform
    ? (post.platformCopy[activePlatform] ?? { title: post.title, caption: post.caption })
    : null

  const previews = useMemo(
    () =>
      post.platforms.map((platformId) => {
        const adapter = getAdapter(platformId)
        const copy = post.platformCopy[platformId] ?? {
          title: post.title,
          caption: post.caption,
        }
        return { platformId, adapter, preview: adapter.formatPreview(copy, parseHashtags(hashtagText)) }
      }),
    [post, hashtagText],
  )

  if (!ready) return <p className="muted">Loading…</p>

  return (
    <div className="stack">
      <div className="page-head">
        <div>
          <p className="eyebrow">{id ? 'Edit' : 'New'}</p>
          <h1>{id ? 'Edit post' : 'Create post'}</h1>
          <p className="lede">
            Write once, then adjust each platform. Saving keeps the draft in this browser.
            Scheduling does not publish anything.
          </p>
        </div>
        {id ? (
          <Link className="text-link" to={`/posts/${id}`}>
            View status
          </Link>
        ) : null}
      </div>

      {notice ? <p className="notice">{notice}</p> : null}

      <section className="panel stack-sm">
        <h2>Video</h2>
        <label className="field">
          Choose a sample video
          <select
            value={
              post.video.kind === 'sample' && post.video.sampleUrl
                ? `${post.video.name}:${post.video.sampleUrl}`
                : ''
            }
            onChange={(event) => {
              const sample = sampleVideos.find(([key]) => key === event.target.value)?.[1]
              if (sample) update('video', sample)
            }}
          >
            <option value="">Select a sample clip…</option>
            {sampleVideos.map(([key, video]) => (
              <option key={key} value={key}>
                {video.name}
              </option>
            ))}
          </select>
        </label>
        <label className="file-btn">
          <input
            type="file"
            accept="video/*"
            onChange={async (event) => {
              const file = event.target.files?.[0]
              if (!file) return
              try {
                const video = await attachVideo(file)
                update('video', video)
                setNotice(null)
              } catch (error) {
                setNotice(
                  error instanceof Error
                    ? `Could not save this video: ${error.message}`
                    : 'Could not save this video. Check browser storage permissions and try again.',
                )
              } finally {
                event.target.value = ''
              }
            }}
          />
          Upload video
        </label>
        <VideoFrame video={post.video} />
      </section>

      <section className="panel stack-sm">
        <h2>Main copy</h2>
        <label className="field">
          Title
          <input
            value={post.title}
            onChange={(event) => update('title', event.target.value)}
            placeholder="What is this video about?"
          />
        </label>
        <label className="field">
          Caption
          <textarea
            rows={6}
            value={post.caption}
            onChange={(event) => update('caption', event.target.value)}
            placeholder="The shared caption. Each platform can diverge from this."
          />
        </label>
        <label className="field">
          Hashtags
          <input
            value={hashtagText}
            onChange={(event) => setHashtagText(event.target.value)}
            placeholder="#studio #behindthescenes"
          />
        </label>
      </section>

      <section className="panel stack-sm">
        <h2>Destinations</h2>
        <div className="platform-picker">
          {adapterList.map((adapter) => {
            const on = post.platforms.includes(adapter.id)
            return (
              <button
                key={adapter.id}
                type="button"
                className={`platform-chip ${on ? 'on' : ''}`}
                onClick={() => togglePlatform(adapter.id)}
              >
                <PlatformMark id={adapter.id} />
                {adapter.name}
              </button>
            )
          })}
        </div>
      </section>

      {post.platforms.length ? (
        <section className="panel stack-sm">
          <h2>Per-platform caption</h2>
          <div className="tab-row">
            {post.platforms.map((platformId) => (
              <button
                key={platformId}
                type="button"
                className={`tab ${activePlatform === platformId ? 'on' : ''}`}
                onClick={() => setActivePlatform(platformId)}
              >
                {getAdapter(platformId).name}
              </button>
            ))}
          </div>
          {activePlatform && activeCopy ? (
            <>
              <p className="muted small">{getAdapter(activePlatform).aspectHint}</p>
              <label className="field">
                {getAdapter(activePlatform).titleRequired ? 'Title (required by this platform)' : 'Title'}
                <input
                  value={activeCopy.title}
                  onChange={(event) =>
                    setPlatformCopy(activePlatform, { title: event.target.value })
                  }
                />
              </label>
              <label className="field">
                Caption
                <textarea
                  rows={6}
                  value={activeCopy.caption}
                  onChange={(event) =>
                    setPlatformCopy(activePlatform, { caption: event.target.value })
                  }
                />
              </label>
              <button
                type="button"
                className="text-link"
                onClick={() =>
                  setPlatformCopy(activePlatform, {
                    title: post.title,
                    caption: post.caption,
                  })
                }
              >
                Reset from main caption
              </button>
            </>
          ) : (
            <p className="muted">Select a platform tab to edit its version.</p>
          )}
        </section>
      ) : null}

      <section>
        <h2>Previews</h2>
        {previews.length ? (
          <div className="preview-grid">
            {previews.map(({ platformId, adapter, preview }) => (
              <article key={platformId} className="preview-card">
                <header>
                  <strong>{adapter.name}</strong>
                  <span className="muted small">
                    {preview.body.length}/{adapter.captionLimit}
                  </span>
                </header>
                {preview.title ? <h3>{preview.title}</h3> : null}
                <p className="preview-body">{preview.body || 'Caption will appear here.'}</p>
                {preview.warnings.map((warning) => (
                  <p key={warning} className="warn-line">
                    {warning}
                  </p>
                ))}
              </article>
            ))}
          </div>
        ) : (
          <p className="empty">Choose platforms to see how each version will read.</p>
        )}
      </section>

      <section className="panel stack-sm">
        <h2>Save</h2>
        <label className="field">
          Schedule time
          <input
            type="datetime-local"
            value={scheduleAt}
            onChange={(event) => setScheduleAt(event.target.value)}
          />
        </label>
        <div className="btn-row">
          <button type="button" className="btn primary" onClick={() => persist('draft')}>
            Save draft
          </button>
          <button type="button" className="btn" onClick={() => persist('scheduled')}>
            Schedule
          </button>
        </div>
        <p className="muted small">
          Schedule only stores a time locally. It does not publish to YouTube, TikTok, or any
          other network.
        </p>
      </section>
    </div>
  )
}
