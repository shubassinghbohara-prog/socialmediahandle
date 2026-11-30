import { useEffect, type ReactNode } from 'react'
import { Layout } from './components/Layout'
import { StudioProvider } from './context/StudioContext'
import { CreatePost } from './pages/CreatePost'
import { Dashboard } from './pages/Dashboard'
import { PostDetail } from './pages/PostDetail'
import { Schedule } from './pages/Schedule'
import { Settings } from './pages/Settings'
import { Router, useRouter } from './router'

function isKnownPath(path: string): boolean {
  return (
    path === '/' ||
    path === '/create' ||
    path === '/schedule' ||
    path === '/settings' ||
    /^\/posts\/[^/]+(?:\/edit)?$/.test(path)
  )
}

function pageFor(path: string): ReactNode {
  if (path === '/create' || /^\/posts\/[^/]+\/edit$/.test(path)) return <CreatePost />
  if (path === '/schedule') return <Schedule />
  if (path === '/settings') return <Settings />
  if (/^\/posts\/[^/]+$/.test(path)) return <PostDetail />
  return <Dashboard />
}

function AppRoutes() {
  const { path, navigate } = useRouter()

  useEffect(() => {
    if (!isKnownPath(path)) navigate('/', { replace: true })
  }, [path, navigate])

  return <Layout>{pageFor(path)}</Layout>
}

export default function App() {
  return (
    <StudioProvider>
      <Router>
        <AppRoutes />
      </Router>
    </StudioProvider>
  )
}
