import { PlatformMark } from '../components/PlatformMark'
import { useStudio } from '../context/StudioContext'
import { getAdapter } from '../platforms'

export function Settings() {
  const { accounts, ready } = useStudio()
  if (!ready) return <p className="muted">Loading…</p>

  return (
    <div className="stack">
      <div className="page-head">
        <div>
          <p className="eyebrow">Accounts</p>
          <h1>Settings</h1>
          <p className="lede">
            Social accounts are listed so you can see how connections will look. None of
            them can publish in this version.
          </p>
        </div>
      </div>

      <div className="account-list">
        {accounts.map((account) => {
          const adapter = getAdapter(account.platformId)
          const connected = account.status === 'demo'
          return (
            <article key={account.platformId} className="account-card">
              <PlatformMark id={account.platformId} />
              <div className="account-copy">
                <div className="account-top">
                  <h2>{adapter.name}</h2>
                  <span className={`conn-badge ${account.status}`}>
                    {connected ? 'Demo account' : 'Not connected'}
                  </span>
                </div>
                {connected ? (
                  <p>
                    {account.displayName} · {account.handle}
                  </p>
                ) : (
                  <p className="muted">No profile attached</p>
                )}
                <p className="muted small">{account.note}</p>
              </div>
              <button type="button" className="btn" disabled>
                {connected ? 'Disconnect (unavailable)' : 'Connect (unavailable)'}
              </button>
            </article>
          )
        })}
      </div>

      <section className="panel">
        <h2>Later integrations</h2>
        <p>
          Each network has its own module in <code>src/platforms/</code>. To add real
          publishing later, implement <code>publish()</code> (and a connect flow) in that
          file only. The rest of the app already stores per-platform captions and previews.
        </p>
      </section>
    </div>
  )
}
