import SiteFooter from '@/components/SiteFooter'
import { CHARGE_NETWORK } from '@/lib/community'

export default function ComunidadPage() {
  const c = CHARGE_NETWORK
  return (
    <div>
      <div className="page-wrap section">
        <div className="eyebrow">Comunidad</div>
        <h1 className="h2">Red de carga, Córdoba y el cargador en casa.</h1>
        <p style={{ color: 'var(--text-2)', margin: '16px 0 32px', maxWidth: 640 }}>{c.sourceNote} Corte: {c.asOf}.</p>

        <div className="stats-row" style={{ margin: '0 0 32px' }}>
          <div style={{ padding: 28 }}>
            <div style={{ fontSize: 40, fontWeight: 700 }}>{c.publicPoints}</div>
            <p style={{ color: 'var(--text-2)' }}>puntos de carga pública</p>
          </div>
          <div style={{ padding: 28 }}>
            <div style={{ fontSize: 40, fontWeight: 700 }}>{c.year2022}</div>
            <p style={{ color: 'var(--text-2)' }}>puntos en 2022</p>
          </div>
          <div style={{ padding: 28, gridColumn: 'span 2' }}>
            <p style={{ color: 'var(--text-2)' }}>{c.plugInGrowth}</p>
          </div>
        </div>

        <div className="model-grid">
          {c.operators.map((o) => (
            <div key={o.name} className="card" style={{ padding: 24 }}>
              <div style={{ fontSize: 22, fontWeight: 700 }}>{o.points}</div>
              <div style={{ color: 'var(--text-2)' }}>{o.name}</div>
            </div>
          ))}
        </div>

        <h2 style={{ margin: '40px 0 16px' }}>Quién cobra cómo</h2>
        <div className="model-grid">
          {c.billing.map((b) => (
            <div key={b.name} className="card" style={{ padding: 24 }}>
              <h3>{b.name}</h3>
              <p style={{ color: 'var(--text-2)', marginTop: 8 }}>{b.note}</p>
            </div>
          ))}
        </div>

        <h2 style={{ margin: '40px 0 16px' }}>Córdoba</h2>
        <div className="card" style={{ padding: 28 }}>
          <p>Tres YPF de 50 kW: {c.cordoba.ypf50kw.join(' · ')}.</p>
          <p style={{ color: 'var(--text-2)', marginTop: 8 }}>{c.cordoba.center22kw}. La guía cita {c.cordoba.capitalGuide} puntos en la capital.</p>
          <p style={{ marginTop: 12 }}>Ruta Buenos Aires–Córdoba: {c.routeBACordoba}</p>
        </div>

        <h2 style={{ margin: '40px 0 16px' }}>Cargador en casa</h2>
        <div className="card" style={{ padding: 28 }}>
          <p>{c.homeCharger.usd}.</p>
          <p style={{ color: 'var(--text-2)', marginTop: 8 }}>{c.homeCharger.board}.</p>
          <p style={{ color: 'var(--text-2)', marginTop: 8 }}>{c.homeCharger.who}.</p>
        </div>
      </div>
      <SiteFooter />
    </div>
  )
}
