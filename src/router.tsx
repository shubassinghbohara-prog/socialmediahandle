import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type MouseEvent,
  type ReactNode,
} from 'react'

interface RouterValue {
  path: string
  navigate: (to: string, options?: { replace?: boolean }) => void
}

const RouterContext = createContext<RouterValue | null>(null)

function currentPath() {
  return window.location.pathname.replace(/\/$/, '') || '/'
}

export function Router({ children }: { children: ReactNode }) {
  const [path, setPath] = useState(currentPath)

  useEffect(() => {
    const onPop = () => setPath(currentPath())
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  const value = useMemo<RouterValue>(
    () => ({
      path,
      navigate: (to, options) => {
        const next = to.replace(/\/$/, '') || '/'
        if (options?.replace) window.history.replaceState({}, '', next)
        else window.history.pushState({}, '', next)
        setPath(next)
      },
    }),
    [path],
  )

  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>
}

export function useRouter() {
  const context = useContext(RouterContext)
  if (!context) throw new Error('useRouter must be used inside Router')
  return context
}

export function useNavigate() {
  return useRouter().navigate
}

export function useParams(): { id?: string } {
  const { path } = useRouter()
  const match = path.match(/^\/posts\/([^/]+)(?:\/edit)?$/)
  return { id: match?.[1] }
}

function handleNav(
  event: MouseEvent<HTMLAnchorElement>,
  to: string,
  navigate: RouterValue['navigate'],
) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  event.preventDefault()
  navigate(to)
}

export function Link({
  to,
  children,
  className,
}: {
  to: string
  children: ReactNode
  className?: string
}) {
  const { navigate } = useRouter()
  return (
    <a href={to} className={className} onClick={(event) => handleNav(event, to, navigate)}>
      {children}
    </a>
  )
}

export function NavLink({
  to,
  end,
  children,
}: {
  to: string
  end?: boolean
  children: ReactNode
}) {
  const { path, navigate } = useRouter()
  const active = end ? path === to : path === to || (to !== '/' && path.startsWith(`${to}/`))
  return (
    <a
      href={to}
      className={active ? 'active' : undefined}
      onClick={(event) => handleNav(event, to, navigate)}
    >
      {children}
    </a>
  )
}
