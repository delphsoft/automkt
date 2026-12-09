'use client'
import { useMemo, useState } from 'react'
import Link from 'next/link'
import toast from 'react-hot-toast'
import SiteFooter from '@/components/SiteFooter'
import { CALC_CLOSE_RATE, FEATURED, IMG, LEVELS, REWARDS, formatUsd, type CatalogModel } from '@/lib/catalog'
import { type AdvisorProfile } from '@/lib/advisor'
import { useReferralStore } from '@/store/referral'

type SFId = 'modelo' | 'tipo' | 'presupuesto' | 'ubicacion' | 'referente'

function Arrow() {
  return (
    <span style={{ display: 'inline-grid', placeItems: 'center', width: 28, height: 28, borderRadius: '50%', background: '#0B1020' }}>
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M3 9L9 3M4 3h5v5" />
      </svg>
    </span>
  )
}

export default function Home() {
  const { code, setCode } = useReferralStore()
  const [openSF, setOpenSF] = useState<SFId | null>(null)
  const [sf, setSF] = useState<Record<SFId, string>>({
    modelo: 'Todos los BYD',
    tipo: 'EV · PHEV',
    presupuesto: 'USD 22k — 60k',
    ubicacion: 'CABA + GBA',
    referente: code || '',
  })
  const [calc, setCalc] = useState(FEATURED.find((m) => m.slug === 'song-pro') ?? FEATURED[0])
  const [refs, setRefs] = useState(6)
  const [ai, setAi] = useState<AdvisorProfile>({
    ciudad: 'CABA', uso: 'urbano', kmIda: 20, kmMes: 1500, budgetUsd: 30000, cargador: 'si', extra: '',
  })
  const [aiLoading, setAiLoading] = useState(false)
  const [aiResult, setAiResult] = useState<Record<string, unknown> | null>(null)
  const [form, setForm] = useState({ nombre: '', apellido: '', email: '', modelo: 'BYD Song Pro DM-i' })

  const sales = Math.round(refs * CALC_CLOSE_RATE)
  const total = sales * calc.commissionUsd
  const options: Record<SFId, string[]> = {
    modelo: ['Todos los BYD', ...FEATURED.map((m) => m.shortName)],
    tipo: ['EV · PHEV', '100% Eléctrico', 'Híbrido enchufable'],
    presupuesto: ['USD 22k — 60k', 'USD 22k — 28k', 'USD 28k — 38k', 'USD 38k — 60k'],
    ubicacion: ['CABA + GBA', 'CABA', 'Córdoba', 'Rosario', 'Mendoza', 'Toda Argentina'],
    referente: [],
  }
  const thumbs = [IMG.dolphin, IMG.yuan, IMG.atto, IMG.song, IMG.shark]

  const filtered = useMemo(() => FEATURED.filter((m) => {
    if (sf.modelo !== 'Todos los BYD' && m.shortName !== sf.modelo && !m.shortName.startsWith(sf.modelo)) return false
    if (sf.tipo === '100% Eléctrico' && m.powertrain !== 'BEV') return false
    if (sf.tipo === 'Híbrido enchufable' && m.powertrain !== 'PHEV') return false
    const p = m.priceUsd
    if (sf.presupuesto === 'USD 22k — 28k' && (p < 22000 || p > 28000)) return false
    if (sf.presupuesto === 'USD 28k — 38k' && (p < 28000 || p > 38000)) return false
    if (sf.presupuesto === 'USD 38k — 60k' && (p < 38000 || p > 60000)) return false
    return true
  }), [sf])

  const pick = (id: SFId, val: string) => { setSF((p) => ({ ...p, [id]: val })); setOpenSF(null) }

  const runAI = async () => {
    setAiLoading(true); setAiResult(null)
    try {
      const res = await fetch('/api/advisor', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ profile: ai }) })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'error')
      setAiResult(data.verdict)
    } catch { setAiResult({ error: true }) }
    setAiLoading(false)
  }

  const talkOwner = async () => {
    await fetch('/api/lead', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ city: ai.ciudad, modelSlug: (aiResult as { slug?: string })?.slug, referrerCode: sf.referente, profile: ai }) })
    toast.success('Lead enviado. Un dueño te contacta en el flujo real.')
  }

  return (
    <div style={{ padding: '24px 24px 0', display: 'flex', flexDirection: 'column', gap: 96 }}>
      <section style={{ position: 'relative', borderRadius: 28, overflow: 'hidden', minHeight: 680, background: '#0B1020', display: 'flex', flexDirection: 'column' }}>
        <img src={IMG.hero} alt="BYD circulando por Buenos Aires al atardecer" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 45%' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(8,10,20,0.42)' }} />
        <header style={{ position: 'relative', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 16, padding: '28px 40px' }}>
          <Link href="/" style={{ color: '#fff', fontSize: 24, fontWeight: 700, letterSpacing: '-0.02em' }}>BYD Drivers</Link>
          <nav style={{ display: 'flex', flexWrap: 'wrap', gap: 32, fontSize: 15, fontWeight: 500 }}>
            <a href="#modelos" style={{ color: '#fff' }}>Modelos</a>
            <a href="#como" style={{ color: '#fff' }}>Cómo funciona</a>
            <a href="#puntos" style={{ color: '#fff' }}>Puntos</a>
            <Link href="/comunidad" style={{ color: '#fff' }}>Comunidad</Link>
            <a href="#asesor" style={{ color: '#fff' }}>Asesor IA</a>
          </nav>
          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            <Link href="/auth/login" style={{ color: '#fff', fontSize: 15, fontWeight: 500 }}>Ingresar</Link>
            <Link href="/dueno" style={{ display: 'inline-flex', alignItems: 'center', gap: 10, background: '#fff', color: '#0B1020', height: 48, padding: '0 12px 0 22px', borderRadius: 999, fontSize: 15, fontWeight: 600 }}>
              Ser referente <Arrow />
            </Link>
          </div>
        </header>
        <div style={{ position: 'relative', flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '40px 24px 96px', gap: 28 }}>
          <h1 style={{ margin: 0, color: '#fff', fontSize: 'clamp(40px, 6vw, 76px)', lineHeight: 1.04, fontWeight: 600, letterSpacing: '-0.035em', maxWidth: 960 }}>
            Comprá tu BYD a través de <em style={{ fontWeight: 400 }}>quien ya maneja uno</em>
          </h1>
          <p style={{ margin: 0, color: '#fff', fontSize: 19, lineHeight: 1.5, maxWidth: 560 }}>
            Los dueños BYD te asesoran, reservás online y retirás en la concesionaria oficial.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '8px 20px', color: '#fff', fontSize: 13, fontWeight: 500 }}>
            {FEATURED.map((m) => <span key={m.slug}>{m.shortName.replace(' DM-i', '')}</span>)}
          </div>
          <a href="#modelos" style={{ display: 'inline-flex', alignItems: 'center', gap: 10, background: '#fff', color: '#0B1020', height: 52, padding: '0 14px 0 26px', borderRadius: 999, fontSize: 16, fontWeight: 600 }}>
            Ver modelos <Arrow />
          </a>
        </div>
      </section>

      <section id="modelos" style={{ maxWidth: 1280, width: '100%', margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 32 }}>
        <h2 style={{ margin: 0, fontSize: 40, fontWeight: 600, letterSpacing: '-0.03em', textAlign: 'center' }}>Elegí tu BYD</h2>
        {openSF && <div onClick={() => setOpenSF(null)} style={{ position: 'fixed', inset: 0, zIndex: 10 }} />}
        <div className="search-pill">
          {([
            ['modelo', 'Modelo'],
            ['tipo', 'Tipo'],
            ['presupuesto', 'Presupuesto'],
            ['ubicacion', 'Ubicación'],
            ['referente', 'Código de referente'],
          ] as [SFId, string][]).map(([id, label]) => (
            <div key={id} style={{ position: 'relative', flex: '1 1 170px', display: 'flex' }}>
              {id === 'referente' ? (
                <label style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '8px 18px', gap: 2, fontSize: 12, color: '#5B6277' }}>
                  {label}
                  <input
                    value={sf.referente}
                    placeholder="¿Te recomendaron?"
                    onChange={(e) => { const v = e.target.value.toUpperCase(); setSF((p) => ({ ...p, referente: v })); setCode(v) }}
                    style={{ border: 0, background: 'transparent', fontSize: 15, fontWeight: 600, color: '#0B1020', outline: 'none' }}
                  />
                </label>
              ) : (
                <button onClick={() => setOpenSF(openSF === id ? null : id)} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 2, padding: '8px 18px', border: 0, borderRadius: 22, background: 'transparent', textAlign: 'left', fontSize: 12, color: '#5B6277' }}>
                  {label}
                  <span style={{ fontSize: 15, fontWeight: 600, color: '#0B1020' }}>{sf[id]}</span>
                </button>
              )}
              {openSF === id && id !== 'referente' && (
                <div role="listbox" style={{ position: 'absolute', top: 'calc(100% + 10px)', left: 0, zIndex: 12, width: 320, padding: 8, background: '#fff', border: '1px solid #E3E6F0', borderRadius: 22, boxShadow: '0 16px 40px rgba(11,16,32,0.14)' }}>
                  {options[id].map((opt, idx) => (
                    <button key={opt} onClick={() => pick(id, opt)} style={{ display: 'flex', alignItems: 'center', gap: 12, width: '100%', minHeight: 48, padding: '6px 10px', border: 0, borderRadius: 14, background: sf[id] === opt ? '#F1F3FB' : 'transparent', textAlign: 'left', fontSize: 15, fontWeight: 600 }}>
                      {id === 'modelo' && (
                        <span style={{ width: 56, height: 40, borderRadius: 8, overflow: 'hidden', background: idx === 0 ? '#0B1020' : '#F1F3FB', color: '#fff', display: 'grid', placeItems: 'center', fontSize: 12, fontWeight: 700, flex: '0 0 auto' }}>
                          {idx === 0 ? 'BYD' : <img src={thumbs[idx - 1]} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />}
                        </span>
                      )}
                      {opt}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
          <a href="#modelos" style={{ flex: '0 0 auto', display: 'inline-flex', alignItems: 'center', gap: 8, height: 52, padding: '0 28px', borderRadius: 999, background: '#0B1020', color: '#fff', fontSize: 15, fontWeight: 600 }}>
            Buscar
          </a>
        </div>

        <div className="stats-row">
          {[
            { n: 'Dueños reales', l: 'Quien ya maneja un BYD te muestra el auto', s: 'Sin métrica inventada' },
            { n: 'USD 500', l: 'Reserva online. El resto en la concesionaria', s: 'Definido en el diseño' },
            { n: 'Oficial', l: 'Entrega, patentamiento y garantía de la marca', s: 'Concesionaria oficial' },
            { n: '~3%', l: 'Comisión fija por modelo al entregar', s: 'Acuerdo por marca pendiente' },
          ].map((s) => (
            <div key={s.n} style={{ flex: '1 1 240px', padding: '28px 24px', display: 'flex', flexDirection: 'column', gap: 6 }}>
              <span style={{ fontSize: 32, fontWeight: 600, letterSpacing: '-0.03em' }}>{s.n}</span>
              <span style={{ fontSize: 14, lineHeight: 1.4 }}>{s.l}</span>
              <span style={{ fontSize: 12, color: '#5B6277' }}>{s.s}</span>
            </div>
          ))}
        </div>

        <div className="model-grid">
          {filtered.map((m) => <ModelCard key={m.slug} m={m} />)}
        </div>
      </section>

      <section style={{ maxWidth: 1280, width: '100%', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 40 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 40 }}>
          <h2 style={{ margin: 0, flex: '1 1 560px', fontSize: 'clamp(32px,4vw,52px)', lineHeight: 1.1, fontWeight: 500, letterSpacing: '-0.03em', maxWidth: 760 }}>
            Un dueño BYD te cuenta cómo es, sin vendedor de por medio
          </h2>
          <div style={{ flex: '0 1 320px' }}>
            <div style={{ display: 'flex', marginBottom: 14 }}>
              {[['M', '#0B1020'], ['S', '#3A4A8C'], ['L', '#C2000F']].map(([l, bg], i) => (
                <span key={l} style={{ width: 40, height: 40, borderRadius: '50%', background: bg, color: '#fff', display: 'grid', placeItems: 'center', fontSize: 14, fontWeight: 600, border: '2px solid #fff', marginLeft: i ? -10 : 0 }}>{l}</span>
              ))}
            </div>
            <p style={{ margin: 0, fontSize: 15, color: '#5B6277' }}>Cada referente maneja el modelo que recomienda. Te muestran el auto, te acompañan en la reserva y siguen ahí después del retiro.</p>
          </div>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
          <div style={{ position: 'relative', flex: '1 1 360px', minHeight: 420, borderRadius: 24, overflow: 'hidden' }}>
            <img src={IMG.song} alt="Song Pro" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
            <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, padding: '72px 28px 28px', background: 'rgba(8,10,20,0.55)', color: '#fff', fontSize: 17, fontWeight: 500 }}>Retirás tu auto en la concesionaria oficial, con la garantía de BYD.</div>
          </div>
          <div style={{ position: 'relative', flex: '1.6 1 520px', minHeight: 420, borderRadius: 24, overflow: 'hidden' }}>
            <img src={IMG.shark} alt="Shark" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
            <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, padding: '72px 28px 28px', background: 'rgba(8,10,20,0.55)', color: '#fff', fontSize: 17, fontWeight: 500 }}>La garantía de 8 años del sistema híbrido está confirmada para el Seal U. El resto, según ficha de cada modelo.</div>
          </div>
        </div>
      </section>

      <section id="como" style={{ maxWidth: 1280, width: '100%', margin: '0 auto', display: 'flex', flexWrap: 'wrap', gap: 56, alignItems: 'center' }}>
        <div style={{ flex: '1 1 460px' }}>
          <span className="eyebrow">Cómo funciona</span>
          <h2 className="h2" style={{ margin: '16px 0 28px' }}>Comprá en 4 pasos con un dueño BYD de tu lado</h2>
          {[
            ['(01)', 'Conocé a un dueño BYD cerca tuyo', 'Te conectamos con alguien de tu zona que ya maneja ese modelo.'],
            ['(02)', 'Reservás online con su código', 'USD 500. El código queda asociado a tu compra.'],
            ['(03)', 'Retirás en la concesionaria oficial', 'Patentamiento y garantía de la marca.'],
            ['(04)', 'El referente cobra su comisión y suma puntos', 'Se paga cuando te entregan el auto.'],
          ].map(([n, t, p], i) => (
            <div key={n} style={{ display: 'flex', gap: 24, padding: '20px 0', borderTop: i === 0 ? '2px solid #0B1020' : '1px solid #E3E6F0', borderBottom: i === 3 ? '1px solid #E3E6F0' : undefined }}>
              <span style={{ fontSize: 13, color: '#5B6277' }}>{n}</span>
              <div>
                <div style={{ fontSize: 18, fontWeight: 600 }}>{t}</div>
                <p style={{ margin: '6px 0 0', fontSize: 14, color: '#5B6277' }}>{p}</p>
              </div>
            </div>
          ))}
        </div>
        <div style={{ flex: '1 1 460px', borderRadius: 24, overflow: 'hidden', minHeight: 480, position: 'relative', background: '#F1F3FB' }}>
          <img src={IMG.dolphin} alt="Dolphin Mini" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
      </section>

      <section id="calculadora" style={{ maxWidth: 1280, width: '100%', margin: '0 auto' }}>
        <span className="eyebrow">Calculadora de ingresos</span>
        <h2 className="h2" style={{ maxWidth: 760, marginBottom: 32 }}>Un BYD recomendado por mes te suma un sueldo extra en dólares</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
          <div className="card" style={{ flex: '1.1 1 460px', padding: 32, display: 'flex', flexDirection: 'column', gap: 24 }}>
            <div style={{ fontSize: 22, fontWeight: 600 }}>¿Cuánto podrías ganar?</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {FEATURED.map((m) => (
                <button key={m.slug} onClick={() => setCalc(m)} style={{ height: 44, padding: '0 18px', borderRadius: 999, border: calc.slug === m.slug ? 0 : '1px solid #E3E6F0', background: calc.slug === m.slug ? '#0B1020' : '#fff', color: calc.slug === m.slug ? '#fff' : '#0B1020', fontSize: 14, fontWeight: 600 }}>
                  {m.shortName.replace(' DM-i', '')}
                </button>
              ))}
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14 }}>
              <span style={{ color: '#5B6277' }}>Personas que te consultan por año</span>
              <strong>{refs} referidos</strong>
            </div>
            <input type="range" min={1} max={36} value={refs} onChange={(e) => setRefs(+e.target.value)} style={{ width: '100%', accentColor: '#0B1020' }} />
            <p style={{ fontSize: 13, color: '#5B6277' }}>Supone 55% de cierre (propuesta, sin dato real).</p>
            <Link href="#referente" className="btn-red" style={{ alignSelf: 'flex-start' }}>Quiero ser referente</Link>
          </div>
          <div style={{ flex: '1 1 400px', background: '#0A1030', color: '#fff', borderRadius: 24, padding: 32 }}>
            <div style={{ fontSize: 13, color: '#AEB6D6' }}>Ganancia anual estimada</div>
            <div style={{ fontSize: 56, fontWeight: 600, letterSpacing: '-0.035em', lineHeight: 1, margin: '8px 0' }}>USD {formatUsd(total)}</div>
            <div style={{ fontSize: 14, color: '#AEB6D6', marginBottom: 24 }}>Más {formatUsd(sales * calc.points)} pts para servicios o tu próximo BYD.</div>
            {[
              ['Referidos por año', String(refs)],
              ['Cierres estimados (55%)', `${sales} ventas`],
              ['Comisión por venta', `USD ${formatUsd(calc.commissionUsd)}`],
            ].map(([k, v]) => (
              <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0', borderTop: '1px solid #2A3563', fontSize: 14 }}>
                <span style={{ color: '#AEB6D6' }}>{k}</span><span>{v}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="puntos" style={{ maxWidth: 1280, width: '100%', margin: '0 auto' }}>
        <span className="eyebrow">Puntos y recompensas</span>
        <h2 className="h2" style={{ maxWidth: 760, marginBottom: 32 }}>Cada recomendación suma. Los puntos se canjean por tu BYD</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
          <div style={{ flex: '1 1 360px', background: '#F1F3FB', borderRadius: 24, padding: 32 }}>
            <div style={{ fontSize: 20, fontWeight: 600, marginBottom: 14 }}>Niveles</div>
            {LEVELS.filter((l) => l.id !== 'platino').map((t) => (
              <div key={t.id} style={{ display: 'flex', justifyContent: 'space-between', background: '#fff', borderRadius: 16, padding: '16px 20px', marginBottom: 10 }}>
                <span style={{ fontWeight: 600 }}>{t.label}</span>
                <span style={{ fontSize: 14, color: '#5B6277' }}>{t.sales}</span>
                <span style={{ fontWeight: 600 }}>{t.pct}</span>
              </div>
            ))}
            <p style={{ fontSize: 13, color: '#5B6277', marginTop: 8 }}>Hoy la web usa monto fijo por modelo; el % por nivel está pendiente.</p>
          </div>
          <div className="card" style={{ flex: '1.4 1 480px', padding: 32 }}>
            <div style={{ fontSize: 20, fontWeight: 600, marginBottom: 8 }}>Qué podés canjear</div>
            {REWARDS.map((r) => (
              <div key={r.name} style={{ display: 'flex', justifyContent: 'space-between', padding: '16px 0', borderTop: '1px solid #E3E6F0', fontSize: 15 }}>
                <span>{r.name}</span><span style={{ fontWeight: 600, color: '#C2000F' }}>{r.points.toLocaleString('es-AR')} pts</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="asesor" style={{ maxWidth: 1280, width: '100%', margin: '0 auto' }}>
        <span className="eyebrow">Asesor inteligente</span>
        <h2 className="h2" style={{ marginBottom: 12 }}>¿Qué BYD es el tuyo? La IA lo calcula en segundos</h2>
        <p style={{ color: '#5B6277', marginBottom: 28, maxWidth: 640 }}>El veredicto sale de reglas sobre las fichas. Claude, si hay clave en el servidor, solo lo explica.</p>
        <div className="card" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', overflow: 'hidden' }}>
          <div style={{ padding: 32, display: 'grid', gap: 12, borderRight: '1px solid #E3E6F0' }}>
            <label style={lab}>Ciudad
              <select value={ai.ciudad} onChange={(e) => setAi({ ...ai, ciudad: e.target.value })} style={inp}>{['CABA', 'GBA', 'Córdoba', 'Rosario', 'Mendoza'].map((c) => <option key={c}>{c}</option>)}</select>
            </label>
            <label style={lab}>Uso principal
              <select value={ai.uso} onChange={(e) => setAi({ ...ai, uso: e.target.value as AdvisorProfile['uso'] })} style={inp}>
                <option value="urbano">Ciudad · tráfico</option>
                <option value="mixto">Ciudad + ruta</option>
                <option value="ruta">Ruta / interurbano</option>
                <option value="campo">Ruta larga / campo</option>
              </select>
            </label>
            <label style={lab}>Km totales por mes
              <input type="number" value={ai.kmMes} onChange={(e) => setAi({ ...ai, kmMes: +e.target.value })} style={inp} />
            </label>
            <label style={lab}>Presupuesto (USD)
              <select value={ai.budgetUsd} onChange={(e) => setAi({ ...ai, budgetUsd: +e.target.value })} style={inp}>
                <option value={22000}>Hasta USD 25.000</option>
                <option value={30000}>Hasta USD 32.000</option>
                <option value={37000}>Hasta USD 38.000</option>
                <option value={60000}>Sin límite definido</option>
              </select>
            </label>
            <label style={lab}>¿Cargador en casa?
              <select value={ai.cargador} onChange={(e) => setAi({ ...ai, cargador: e.target.value as AdvisorProfile['cargador'] })} style={inp}>
                <option value="si">Sí / puedo instalar</option>
                <option value="no">No, solo carga pública</option>
                <option value="garage">Garage compartido</option>
              </select>
            </label>
            <button onClick={runAI} disabled={aiLoading} className="btn-red">{aiLoading ? 'Calculando…' : 'Analizar mi perfil con IA'}</button>
          </div>
          <div style={{ padding: 32, background: '#F1F3FB' }}>
            {!aiResult && <p style={{ color: '#5B6277' }}>Completá tu perfil. El motor de reglas elige el modelo; a favor y en contra salen de la ficha.</p>}
            {aiResult && 'error' in aiResult && <p>No se pudo calcular.</p>}
            {aiResult && !('error' in aiResult) && (
              <div>
                <div style={{ fontSize: 13, color: '#5B6277', marginBottom: 8 }}>Recomendación para tu perfil</div>
                <h3 style={{ fontSize: 28, marginBottom: 8 }}>BYD {String(aiResult.modelo)}</h3>
                <p style={{ color: '#5B6277', marginBottom: 10 }}>{String(aiResult.por_que)}</p>
                <p style={{ color: '#5B6277', marginBottom: 16 }}><strong>En contra.</strong> {String(aiResult.contra)}</p>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  <Link href={`/modelo/${aiResult.slug}`} className="btn-red">Ver ficha</Link>
                  <button onClick={talkOwner} className="btn-ghost">Hablar con un dueño</button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <section style={{ maxWidth: 1280, width: '100%', margin: '0 auto' }}>
        <span className="eyebrow">Tecnología de confianza</span>
        <h2 className="h2" style={{ marginBottom: 28 }}>Lo que está listo y lo que viene</h2>
        <div className="model-grid">
          {[
            ['RENAPER · Próximamente', 'La verificación de identidad está simulada. No prometemos activación biométrica hasta tener la integración.'],
            ['Seguro · derivación', 'No emitimos pólizas. Derivamos a un productor asesor matriculado (Ley 22.400, SSN).'],
            ['Batería · mecánico BYD', 'El informe de estado lo hace un mecánico autorizado. Este sitio no conecta umbrales OBD.'],
          ].map(([t, p]) => (
            <div key={t} className="card" style={{ flex: '1 1 280px', padding: 28 }}>
              <h3 style={{ fontSize: 20, marginBottom: 10 }}>{t}</h3>
              <p style={{ color: '#5B6277', fontSize: 14 }}>{p}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="referente" style={{ maxWidth: 1280, width: '100%', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }} className="two-col">
        <div>
          <span className="eyebrow">Programa de referentes</span>
          <h2 className="h2">Activar mi panel</h2>
          <p style={{ color: '#5B6277', margin: '16px 0' }}>Si ya manejás un BYD, en minutos tenés tu link. Validación de dueño y RENAPER: próximamente.</p>
          <blockquote style={{ borderLeft: '2px solid #C2000F', paddingLeft: 16, color: '#5B6277', fontStyle: 'italic' }}>
            “Recomiendo mi Song Pro porque me encanta. Que encima me paguen por hacerlo es absurdo.”
            <div style={{ fontStyle: 'normal', fontSize: 13, marginTop: 8 }}>Lucía F. · referente · Mendoza · ejemplo ilustrativo</div>
          </blockquote>
        </div>
        <div className="card" style={{ padding: 32, display: 'grid', gap: 12 }}>
          <input placeholder="Nombre" value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} style={inp} />
          <input placeholder="Apellido" value={form.apellido} onChange={(e) => setForm({ ...form, apellido: e.target.value })} style={inp} />
          <input placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} style={inp} />
          <select value={form.modelo} onChange={(e) => setForm({ ...form, modelo: e.target.value })} style={inp}>
            {FEATURED.map((m) => <option key={m.slug}>{m.name}</option>)}
          </select>
          <Link href="/dueno" className="btn-red" style={{ justifyContent: 'center' }}>Activar mi link de referente</Link>
        </div>
      </section>

      <section className="cta-grid" style={{ maxWidth: 1280, width: '100%', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <div style={{ background: '#0B1020', color: '#fff', borderRadius: 24, padding: 40 }}>
          <div style={{ fontSize: 13, color: '#AEB6D6', marginBottom: 8 }}>Para dueños BYD</div>
          <h3 style={{ fontSize: 32, fontWeight: 500, marginBottom: 16 }}>Convertí tu BYD en una segunda fuente de ingresos</h3>
          <Link href="/dueno" style={{ display: 'inline-flex', background: '#fff', color: '#0B1020', height: 48, padding: '0 22px', borderRadius: 999, fontWeight: 600, alignItems: 'center' }}>Ir al panel</Link>
        </div>
        <div style={{ background: '#F1F3FB', borderRadius: 24, padding: 40 }}>
          <div style={{ fontSize: 13, color: '#5B6277', marginBottom: 8 }}>Para compradores</div>
          <h3 style={{ fontSize: 32, fontWeight: 500, marginBottom: 16 }}>Comprá tu BYD con la guía de quien ya lo maneja</h3>
          <a href="#modelos" className="btn-red">Ver modelos</a>
        </div>
      </section>

      <SiteFooter />
    </div>
  )
}

function ModelCard({ m }: { m: CatalogModel }) {
  return (
    <Link href={`/modelo/${m.slug}`} style={{ flex: '1 1 220px', display: 'flex', flexDirection: 'column', gap: 10, textAlign: 'center', minWidth: 180 }}>
      <div style={{ aspectRatio: '4 / 3', borderRadius: 22, background: '#F1F3FB', overflow: 'hidden' }}>
        <img src={m.img} alt={m.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </div>
      <div style={{ fontSize: 17, fontWeight: 600, marginTop: 6 }}>{m.shortName}</div>
      <div style={{ fontSize: 13, color: '#5B6277' }}>{m.sub}</div>
      <div style={{ border: '1px solid #E3E6F0', borderRadius: 999, padding: '11px 0', fontSize: 14, fontWeight: 600 }}>USD {formatUsd(m.priceUsd)}</div>
      <div style={{ fontSize: 12, fontWeight: 600, color: '#C2000F' }}>Referente: +{m.points.toLocaleString('es-AR')} pts</div>
    </Link>
  )
}

const lab: React.CSSProperties = { fontSize: 12, color: '#5B6277', display: 'grid', gap: 6 }
const inp: React.CSSProperties = { width: '100%', padding: '11px 14px', background: '#F7F8FC', border: '1px solid #E3E6F0', borderRadius: 12, fontFamily: 'inherit', fontSize: 15, color: '#0B1020', outline: 'none' }
