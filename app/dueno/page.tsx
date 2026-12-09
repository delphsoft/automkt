'use client'
import { useState } from 'react'
import toast from 'react-hot-toast'
import SiteFooter from '@/components/SiteFooter'
import { DEMO_NOTE, DEMO_ORDERS, DEMO_REFERRERS } from '@/lib/demo'
import { LEVELS, REWARDS, FEATURED, formatUsd } from '@/lib/catalog'

export default function DuenoPage() {
  const me = { ...DEMO_REFERRERS[1], name: 'Martín R.', code: 'BYD-CBA12', points: 4200, sales: 3, level: 'Plata' }
  const link = typeof window !== 'undefined' ? `${window.location.origin}/?ref=${me.code}` : `https://byd-drivers.ar/?ref=${me.code}`
  const [tab, setTab] = useState<'pedidos' | 'ventas' | 'canje'>('pedidos')

  return (
    <div>
      <div className="page-wrap section">
        <div className="eyebrow">Panel /dueno</div>
        <h1 className="h2">Hola, {me.name}</h1>
        <p style={{ color: 'var(--warn)', margin: '12px 0 28px' }}>{DEMO_NOTE}</p>

        <div className="card" style={{ padding: 24, marginBottom: 16, display: 'flex', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap' }}>
          <div>
            <div style={{ fontSize: 12, color: 'var(--text-3)' }}>Tu código</div>
            <div style={{ fontSize: 28, fontFamily: 'Geist Mono, monospace', color: 'var(--byd-red-2)' }}>{me.code}</div>
            <button className="btn-ghost" style={{ marginTop: 10 }} onClick={() => { navigator.clipboard.writeText(link); toast.success('Link copiado') }}>Copiar link</button>
          </div>
          <div>
            <div style={{ fontSize: 12, color: 'var(--text-3)' }}>Nivel</div>
            <div style={{ fontSize: 28 }}>{me.level}</div>
            <div style={{ color: 'var(--text-2)' }}>{me.sales} ventas entregadas · {me.points.toLocaleString('es-AR')} pts</div>
          </div>
        </div>

        <div className="stats-row" style={{ margin: '0 0 24px' }}>
          {LEVELS.map((l) => (
            <div key={l.id} style={{ padding: 20 }}>
              <div>{l.label}</div>
              <div style={{ color: 'var(--text-3)', fontSize: 13 }}>{l.sales}</div>
              <div style={{ fontFamily: 'Geist Mono, monospace', color: 'var(--gold)' }}>{l.pct}</div>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
          {(['pedidos', 'ventas', 'canje'] as const).map((t) => (
            <button key={t} onClick={() => setTab(t)} className={tab === t ? 'btn-red' : 'btn-ghost'}>{t}</button>
          ))}
        </div>

        {tab === 'pedidos' && (
          <div className="card" style={{ padding: 8 }}>
            {DEMO_ORDERS.map((o) => (
              <div key={o.id} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', padding: 16, borderBottom: '1px solid var(--border)', fontSize: 14 }}>
                <span>{o.id}</span><span>{o.model}</span><span>{o.stage}</span><span>USD {formatUsd(o.amountUsd)}</span>
              </div>
            ))}
          </div>
        )}
        {tab === 'ventas' && (
          <div className="card" style={{ padding: 24 }}>
            {FEATURED.map((m) => (
              <div key={m.slug} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
                <span>{m.shortName}</span>
                <span style={{ color: 'var(--byd-red-2)', fontFamily: 'Geist Mono, monospace' }}>USD {formatUsd(m.commissionUsd)} · +{m.points} pts</span>
              </div>
            ))}
          </div>
        )}
        {tab === 'canje' && (
          <div className="card" style={{ padding: 24 }}>
            {REWARDS.map((r) => (
              <div key={r.name} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid var(--border)' }}>
                <span>{r.name} · {r.points.toLocaleString('es-AR')} pts</span>
                <button className="btn-ghost" onClick={() => toast.success(me.points >= r.points ? 'Canje demo registrado (libro mayor solo-inserción).' : 'Puntos insuficientes')}>Canjear</button>
              </div>
            ))}
          </div>
        )}

        <h2 style={{ margin: '36px 0 12px' }}>Ranking público</h2>
        <p style={{ color: 'var(--text-3)', fontSize: 13, marginBottom: 12 }}>Solo inicial, ciudad y nivel.</p>
        <div className="card" style={{ padding: 8 }}>
          {DEMO_REFERRERS.map((r) => (
            <div key={r.code} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', padding: 16, borderBottom: '1px solid var(--border)' }}>
              <span>{r.name}</span><span>{r.city}</span><span>{r.level}</span>
            </div>
          ))}
        </div>
      </div>
      <SiteFooter />
    </div>
  )
}
