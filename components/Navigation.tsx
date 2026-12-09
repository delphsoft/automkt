'use client'
import Link from 'next/link'
import { useAuth } from '@/hooks/useAuth'
import { usePathname } from 'next/navigation'
import { isDemoMode } from '@/lib/supabase'

const links = [
  { href: '/#modelos', label: 'Modelos' },
  { href: '/comunidad', label: 'Comunidad' },
  { href: '/#como', label: 'Cómo funciona' },
  { href: '/#referente', label: 'Ser referente' },
  { href: '/#asesor', label: 'Asesor IA' },
]

export default function Navigation() {
  const { user, logout } = useAuth()
  const pathname = usePathname()

  return (
    <header className="site-nav">
      <nav className="site-nav-inner">
        <Link href="/" className="site-logo">
          <span className="site-mark">BYD</span>
          <span>
            Drivers{' '}
            <span style={{ color: 'var(--text-3)', fontWeight: 400, fontSize: 13 }}>Argentina</span>
          </span>
        </Link>

        <div className="site-nav-links">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              style={{
                textDecoration: 'none',
                color: pathname === l.href ? 'var(--text)' : 'var(--text-2)',
              }}
            >
              {l.label}
            </Link>
          ))}
        </div>

        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          {isDemoMode && (
            <span style={{ fontSize: 11, color: 'var(--text-3)', fontFamily: 'Geist Mono, monospace' }}>
              DEMO
            </span>
          )}
          {user ? (
            <>
              <Link href="/dueno" className="btn-ghost">Panel</Link>
              <button onClick={logout} className="btn-ghost">Salir</button>
            </>
          ) : (
            <>
              <Link href="/auth/login" className="btn-ghost">Ingresar</Link>
              <Link href="/dueno" className="btn-red">Ser referente</Link>
            </>
          )}
        </div>
      </nav>
    </header>
  )
}
