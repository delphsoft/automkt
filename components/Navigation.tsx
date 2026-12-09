'use client'
import { useState } from 'react'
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
  const [open, setOpen] = useState(false)
  if (pathname === '/') return null

  return (
    <header className="site-nav">
      <nav className="site-nav-inner">
        <Link href="/" className="site-logo">
          <img src="/brand/icon.svg" alt="" width={28} height={28} />
          BYD Drivers
        </Link>
        <div className="site-nav-links">
          {links.map((l) => (
            <Link key={l.href} href={l.href}>{l.label}</Link>
          ))}
        </div>
        <div className="site-nav-cta">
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
        <button type="button" className="nav-burger" aria-label="Abrir menú" onClick={() => setOpen(true)}>
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="#0B1020" strokeWidth="1.7" strokeLinecap="round" aria-hidden>
            <path d="M3 6h12M3 12h12" />
          </svg>
        </button>
      </nav>
      {open && (
        <div className="nav-sheet">
          <button type="button" className="nav-sheet-close" aria-label="Cerrar menú" onClick={() => setOpen(false)}>×</button>
          {links.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</Link>
          ))}
          <Link href="/auth/login" onClick={() => setOpen(false)}>Ingresar</Link>
          <Link href="/dueno" className="btn-red" onClick={() => setOpen(false)}>Ser referente</Link>
        </div>
      )}
    </header>
  )
}
