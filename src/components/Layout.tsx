import type { ReactNode } from 'react'
import { NavLink } from '../router'

const links = [
  { to: '/', label: 'Dashboard', end: true },
  { to: '/create', label: 'Create' },
  { to: '/schedule', label: 'Schedule' },
  { to: '/settings', label: 'Settings' },
]

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="app-shell">
      <aside className="sidenav">
        <div className="brand">
          <span className="brand-mark">NB</span>
          <div>
            <strong>North Bench</strong>
            <p>Video post studio</p>
          </div>
        </div>
        <nav>
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.end}>
              {link.label}
            </NavLink>
          ))}
        </nav>
        <p className="sidenav-note">
          Local demo. Posts stay on this device. Nothing is sent to social platforms.
        </p>
      </aside>
      <div className="main-wrap">
        <header className="topbar">
          <div className="brand mobile-only">
            <span className="brand-mark">NB</span>
            <strong>North Bench</strong>
          </div>
          <p className="demo-banner">
            Publishing is not connected. Drafts and schedules are saved in this browser only.
          </p>
        </header>
        <main className="page">{children}</main>
      </div>
      <nav className="bottomnav">
        {links.map((link) => (
          <NavLink key={link.to} to={link.to} end={link.end}>
            {link.label}
          </NavLink>
        ))}
      </nav>
    </div>
  )
}
