import { useMemo, useState } from 'react'
import { Link } from '../router'
import { PlatformPills } from '../components/PlatformMark'
import { StatusBadge } from '../components/StatusBadge'
import { useStudio } from '../context/StudioContext'
import { formatDateTime, monthLabel, sameDay, startOfMonth } from '../lib/dates'
import type { SocialPost } from '../types'

export function Schedule() {
  const { posts, ready } = useStudio()
  const [cursor, setCursor] = useState(() => startOfMonth(new Date()))
  const [selected, setSelected] = useState<Date>(() => new Date())

  const scheduled = useMemo(
    () =>
      posts
        .filter((post) => post.status === 'scheduled' && post.scheduledFor)
        .sort((a, b) => (a.scheduledFor ?? '').localeCompare(b.scheduledFor ?? '')),
    [posts],
  )

  const cells = useMemo(() => buildCells(cursor), [cursor])

  const selectedPosts = scheduled.filter((post) =>
    sameDay(new Date(post.scheduledFor as string), selected),
  )

  if (!ready) return <p className="muted">Loading…</p>

  return (
    <div className="stack">
      <div className="page-head">
        <div>
          <p className="eyebrow">Upcoming</p>
          <h1>Schedule</h1>
          <p className="lede">
            A month view of queued posts, plus a list you can scan on a phone. Click a post
            to edit it.
          </p>
        </div>
      </div>

      <div className="schedule-layout">
        <section className="panel calendar-panel">
          <div className="cal-nav">
            <button
              type="button"
              className="btn"
              onClick={() =>
                setCursor(new Date(cursor.getFullYear(), cursor.getMonth() - 1, 1))
              }
            >
              Previous
            </button>
            <h2>{monthLabel(cursor)}</h2>
            <button
              type="button"
              className="btn"
              onClick={() =>
                setCursor(new Date(cursor.getFullYear(), cursor.getMonth() + 1, 1))
              }
            >
              Next
            </button>
          </div>
          <div className="cal-weekdays">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
              <span key={day}>{day}</span>
            ))}
          </div>
          <div className="cal-grid">
            {cells.map((cell, index) => {
              if (!cell) return <div key={`pad-${index}`} className="cal-cell empty" />
              const dayPosts = scheduled.filter((post) =>
                sameDay(new Date(post.scheduledFor as string), cell),
              )
              const isSelected = sameDay(cell, selected)
              const isToday = sameDay(cell, new Date())
              return (
                <button
                  key={cell.toISOString()}
                  type="button"
                  className={`cal-cell ${isSelected ? 'selected' : ''} ${isToday ? 'today' : ''}`}
                  onClick={() => setSelected(cell)}
                >
                  <span>{cell.getDate()}</span>
                  {dayPosts.length ? <i className="dot">{dayPosts.length}</i> : null}
                </button>
              )
            })}
          </div>
          <div className="cal-day-posts">
            <h3>{selected.toDateString()}</h3>
            {selectedPosts.length ? (
              selectedPosts.map((post) => <ScheduleRow key={post.id} post={post} />)
            ) : (
              <p className="muted">No posts on this day.</p>
            )}
          </div>
        </section>

        <section>
          <h2>All upcoming</h2>
          <div className="list">
            {scheduled.length ? (
              scheduled.map((post) => <ScheduleRow key={post.id} post={post} />)
            ) : (
              <p className="empty">No scheduled posts. Open a draft and pick a date.</p>
            )}
          </div>
        </section>
      </div>
    </div>
  )
}

function ScheduleRow({ post }: { post: SocialPost }) {
  return (
    <article className="schedule-row">
      <div>
        <StatusBadge status={post.status} />
        <h3>
          <Link to={`/posts/${post.id}`}>{post.title || 'Untitled post'}</Link>
        </h3>
        <p className="muted small">{formatDateTime(post.scheduledFor)}</p>
        <PlatformPills ids={post.platforms} />
      </div>
      <Link className="btn" to={`/posts/${post.id}/edit`}>
        Edit
      </Link>
    </article>
  )
}

function buildCells(month: Date): (Date | null)[] {
  const first = startOfMonth(month)
  const startPad = first.getDay()
  const days = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate()
  const cells: (Date | null)[] = []
  for (let i = 0; i < startPad; i += 1) cells.push(null)
  for (let day = 1; day <= days; day += 1) {
    cells.push(new Date(month.getFullYear(), month.getMonth(), day))
  }
  return cells
}
