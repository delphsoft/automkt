'use client'
import Link from 'next/link'
import { useAuth } from '@/hooks/useAuth'
import { usePathname } from 'next/navigation'
import { isDemoMode } from '@/lib/supabase'

const links = [
  { href: '/#modelos', label: 'Modelos' },
  { href: '/#como', label: 'Cómo funciona' },
  { href: '/#puntos', label: 'Puntos' },
  { href: '/comunidad', label: 'Comunidad' },
  { href: '/#asesor', label: 'Asesor IA' },
]

export default function Navigation() {
  const { user, logout } = useAuth()
  const pathname = usePathname()
  if (pathname === '/') return null

  return (
    <header className="site-nav">
      <nav className="site-nav-inner">
        <Link href="/" className="site-logo">BYD Drivers</Link>
        <div className="site-nav-links">
          {links.map((l) => (
            <Link key={l.href} href={l.href}>{l.label}</Link>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
          {isDemoMode && <span style={{ fontSize: 12, color: 'var(--text-2)' }}>DEMO</span>}
          {user ? (
            <>
              <Link href="/dueno" className="btn-ghost">Panel</Link>
              <button onClick={logout} className="btn-ghost">Salir</button>
            </>
          ) : (
            <>
              <Link href="/auth/login">Ingresar</Link>
              <Link href="/dueno" className="btn-red">Ser referente</Link>
            </>
          )}
        </div>
      </nav>
    </header>
  )
}
