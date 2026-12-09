import SiteFooter from '@/components/SiteFooter'
import { CATALOG, formatUsd } from '@/lib/catalog'
import { DEMO_ORDERS, DEMO_REFERRERS, DEMO_NOTE } from '@/lib/demo'

export default function AdminPage() {
  return (
    <div>
      <div className="page-wrap section">
        <div className="eyebrow">Admin</div>
        <h1 className="h2">Resumen operativo</h1>
        <p style={{ color: 'var(--warn)', margin: '12px 0 28px' }}>{DEMO_NOTE}</p>
        <div className="stats-row" style={{ margin: '0 0 32px' }}>
          {[
            ['Leads demo', String(DEMO_ORDERS.length)],
            ['Referentes demo', String(DEMO_REFERRERS.length)],
            ['Modelos BYD activos', String(CATALOG.filter((m) => m.brand === 'BYD' && m.program === 'active').length)],
            ['Marcas apagadas', 'Geely · Leapmotor'],
          ].map(([k, v]) => (
            <div key={k} style={{ padding: 24 }}>
              <div style={{ fontSize: 12, color: 'var(--text-3)' }}>{k}</div>
              <div style={{ fontSize: 22, fontWeight: 700 }}>{v}</div>
            </div>
          ))}
        </div>
        <h2>Catálogo</h2>
        <div className="card" style={{ padding: 8, marginTop: 12 }}>
          {CATALOG.map((m) => (
            <div key={m.slug} style={{ display: 'grid', gridTemplateColumns: '1.4fr 0.6fr 0.6fr 0.8fr 0.6fr', padding: 14, borderBottom: '1px solid var(--border)', fontSize: 13 }}>
              <span>{m.name}</span>
              <span>{m.program}</span>
              <span>USD {formatUsd(m.priceUsd)}</span>
              <span>{m.commissionUsd ? `USD ${m.commissionUsd}` : '—'}</span>
              <span>{m.points || '—'}</span>
            </div>
          ))}
        </div>
      </div>
      <SiteFooter />
    </div>
  )
}
