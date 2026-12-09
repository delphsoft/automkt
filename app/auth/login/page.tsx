'use client'
import { useState } from 'react'
import { useAuth } from '@/hooks/useAuth'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import toast from 'react-hot-toast'
import { isDemoMode } from '@/lib/supabase'

export default function Login() {
  const { login, error } = useAuth()
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (isDemoMode) {
      toast.success('Modo demo: entrá al panel sin Supabase')
      router.push('/dueno')
      return
    }
    setLoading(true)
    try {
      await login(email, password)
      toast.success('Bienvenido')
      router.push('/dueno')
    } catch {
      /* hook */
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="page-wrap" style={{ padding: '80px 20px', maxWidth: 480 }}>
      <h1 className="h2">Ingresar</h1>
      <p style={{ color: 'var(--text-3)', margin: '12px 0 24px' }}>{isDemoMode ? 'Modo demo: el panel abre sin cuenta.' : 'Usá tu cuenta de referente.'}</p>
      {error && <p style={{ color: 'var(--danger)', marginBottom: 12 }}>{error}</p>}
      <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 12 }}>
        <input type="email" required placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} style={inp} />
        <input type="password" required placeholder="Contraseña" value={password} onChange={(e) => setPassword(e.target.value)} style={inp} />
        <button className="btn-red" type="submit" disabled={loading} style={{ justifyContent: 'center' }}>{loading ? '…' : 'Entrar'}</button>
      </form>
      <Link href="/auth/signup" style={{ display: 'block', marginTop: 16, color: 'var(--text-2)' }}>Crear cuenta</Link>
    </div>
  )
}

const inp: React.CSSProperties = { width: '100%', padding: '11px 14px', background: 'rgba(0,0,0,.35)', border: '1px solid var(--border)', borderRadius: 10, fontFamily: 'Sora, sans-serif', fontSize: 14, color: 'var(--text)', outline: 'none' }
