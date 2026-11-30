import { Link } from '../router'
import { PostCard } from '../components/PostCard'
import { useStudio } from '../context/StudioContext'

export function Dashboard() {
  const { posts, ready } = useStudio()
  if (!ready) return <p className="muted">Loading studio…</p>

  const drafts = posts.filter((post) => post.status === 'draft')
  const scheduled = posts
    .filter((post) => post.status === 'scheduled')
    .sort((a, b) => (a.scheduledFor ?? '').localeCompare(b.scheduledFor ?? ''))
  const published = posts
    .filter((post) => post.status === 'published')
    .sort((a, b) => (b.publishedAt ?? '').localeCompare(a.publishedAt ?? ''))
    .slice(0, 4)
  const failed = posts.filter((post) => post.status === 'failed')

  return (
    <div className="stack">
      <div className="page-head">
        <div>
          <p className="eyebrow">Overview</p>
          <h1>Dashboard</h1>
          <p className="lede">
            Prepare video posts once, then tune the caption for each platform. Sample posts
            are already here so you can click around immediately.
          </p>
        </div>
        <Link className="btn primary" to="/create">
          Create post
        </Link>
      </div>

      <section className="stat-grid">
        <Stat label="Drafts" value={drafts.length} />
        <Stat label="Scheduled" value={scheduled.length} />
        <Stat label="Published (demo)" value={posts.filter((p) => p.status === 'published').length} />
        <Stat label="Failed" value={failed.length} tone={failed.length ? 'warn' : undefined} />
      </section>

      {failed.length ? (
        <section className="panel warn-panel">
          <h2>Needs attention</h2>
          <div className="card-grid">
            {failed.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </section>
      ) : null}

      <section>
        <SectionTitle title="Drafts" to="/create" action="New draft" empty={!drafts.length} />
        {drafts.length ? (
          <div className="card-grid">
            {drafts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <Empty text="No drafts. Create a post and save it." />
        )}
      </section>

      <section>
        <SectionTitle title="Scheduled" to="/schedule" action="Open calendar" empty={!scheduled.length} />
        {scheduled.length ? (
          <div className="card-grid">
            {scheduled.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <Empty text="Nothing is queued. Schedule a draft from the editor." />
        )}
      </section>

      <section>
        <SectionTitle title="Recently published" empty={!published.length} />
        <p className="muted small section-note">
          These are marked published for the demo. They were not sent to any network.
        </p>
        {published.length ? (
          <div className="card-grid">
            {published.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <Empty text="No published sample posts." />
        )}
      </section>
    </div>
  )
}

function Stat({
  label,
  value,
  tone,
}: {
  label: string
  value: number
  tone?: 'warn'
}) {
  return (
    <div className={`stat ${tone ?? ''}`}>
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  )
}

function SectionTitle({
  title,
  to,
  action,
  empty,
}: {
  title: string
  to?: string
  action?: string
  empty?: boolean
}) {
  return (
    <div className="section-head">
      <h2>{title}</h2>
      {to && action && !empty ? (
        <Link className="text-link" to={to}>
          {action}
        </Link>
      ) : null}
    </div>
  )
}

function Empty({ text }: { text: string }) {
  return <p className="empty">{text}</p>
}
