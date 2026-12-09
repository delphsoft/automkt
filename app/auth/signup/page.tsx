'use client'
import { useState } from 'react'
import { useAuth } from '@/hooks/useAuth'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import toast from 'react-hot-toast'
import { isDemoMode } from '@/lib/supabase'

export default function Signup() {
  const { signup, error } = useAuth()
  const router = useRouter()
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '', user_type: 'buyer' as const })
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (isDemoMode) {
      toast.success('Modo demo: panel de referente')
      router.push('/dueno')
      return
    }
    setLoading(true)
    try {
      await signup(form.email, form.password, { name: form.name, phone: form.phone, email: form.email, user_type: form.user_type })
      toast.success('Cuenta creada')
      router.push('/dueno')
    } catch {
      /* hook */
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="page-wrap" style={{ padding: '80px 20px', maxWidth: 480 }}>
      <h1 className="h2">Alta de referente</h1>
      <p style={{ color: 'var(--text-3)', margin: '12px 0 24px' }}>Validación de dueño y RENAPER: próximamente.</p>
      {error && <p style={{ color: 'var(--danger)' }}>{error}</p>}
      <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 12 }}>
        <input required placeholder="Nombre" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} style={inp} />
        <input required type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} style={inp} />
        <input required type="password" minLength={6} placeholder="Contraseña" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} style={inp} />
        <input required placeholder="Teléfono" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} style={inp} />
        <button className="btn-red" disabled={loading} style={{ justifyContent: 'center' }}>Crear cuenta</button>
      </form>
      <Link href="/auth/login" style={{ display: 'block', marginTop: 16, color: 'var(--text-2)' }}>Ya tengo cuenta</Link>
    </div>
  )
}

const inp: React.CSSProperties = { width: '100%', padding: '11px 14px', background: 'rgba(0,0,0,.35)', border: '1px solid var(--border)', borderRadius: 10, fontFamily: 'Sora, sans-serif', fontSize: 14, color: 'var(--text)', outline: 'none' }
