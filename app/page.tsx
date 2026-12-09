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

function Check() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0B1020" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden style={{ flex: '0 0 auto', marginTop: 3 }}>
      <path d="M20 6 9 17l-5-5" />
    </svg>
  )
}

export default function Home() {
  const { code, setCode } = useReferralStore()
  const [menu, setMenu] = useState(false)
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
  const [form, setForm] = useState({ nombre: '', apellido: '', email: '', modelo: 'Song Pro DM-i', ciudad: 'CABA' })

  const sales = Math.round(refs * CALC_CLOSE_RATE)
  const total = sales * calc.commissionUsd
  const options: Record<SFId, string[]> = {
    modelo: ['Todos los BYD', ...FEATURED.map((m) => m.shortName)],
    tipo: ['EV · PHEV', '100% Eléctrico', 'Híbrido enchufable'],
    presupuesto: ['USD 22k — 60k', 'USD 22k — 28k', 'USD 28k — 38k', 'USD 38k — 60k'],
    ubicacion: ['CABA + GBA', 'Córdoba', 'Rosario', 'Mendoza', 'Toda Argentina'],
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

  const tile = (label: string, value: string) => (
    <div style={{ flex: '1 1 140px', background: '#fff', borderRadius: 16, padding: 16, display: 'flex', flexDirection: 'column', gap: 4 }}>
      <span style={{ fontSize: 12, color: '#5B6277' }}>{label}</span>
      <span style={{ fontSize: 24, fontWeight: 600 }}>{value}</span>
    </div>
  )

  const money = (n: unknown) => (typeof n === 'number' && n > 0 ? `USD ${formatUsd(Math.round(n))}` : 'USD [—]')
  const years = (n: unknown) => (typeof n === 'number' && n > 0 ? `${n} años` : '[—] años')

  return (
    <div style={{ padding: '24px 24px 0', display: 'flex', flexDirection: 'column', gap: 96 }}>
      <section className="hero-wrap" style={{ position: 'relative', borderRadius: 28, overflow: 'hidden', minHeight: 680, background: '#0B1020', display: 'flex', flexDirection: 'column' }}>
        <img src={IMG.hero} alt="BYD Yuan Pro circulando por Buenos Aires al atardecer" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 45%' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(8,10,20,0.42)' }} />
        <header style={{ position: 'relative', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 16, padding: '28px 40px' }}>
          <Link href="/" style={{ color: '#fff', fontSize: 24, fontWeight: 700, letterSpacing: '-0.02em', display: 'inline-flex', alignItems: 'center', gap: 10 }}>
            <img src="/brand/icon.svg" alt="" width={32} height={32} />
            BYD Drivers
          </Link>
          <nav className="hero-desktop-nav" style={{ flexWrap: 'wrap', gap: 32, fontSize: 15, fontWeight: 500 }}>
            <a href="#modelos" style={{ color: '#fff' }}>Modelos</a>
            <a href="#como" style={{ color: '#fff' }}>Cómo funciona</a>
            <a href="#puntos" style={{ color: '#fff' }}>Puntos</a>
            <a href="#asesor" style={{ color: '#fff' }}>Asesor IA</a>
          </nav>
          <div className="hero-desktop-cta" style={{ alignItems: 'center', gap: 20 }}>
            <Link href="/auth/login" style={{ color: '#fff', fontSize: 15, fontWeight: 500 }}>Ingresar</Link>
            <Link href="#referente" style={{ display: 'inline-flex', alignItems: 'center', gap: 10, background: '#fff', color: '#0B1020', height: 48, padding: '0 12px 0 22px', borderRadius: 999, fontSize: 15, fontWeight: 600 }}>
              Ser referente <Arrow />
            </Link>
          </div>
          <button type="button" className="hero-burger" aria-label="Abrir menú" onClick={() => setMenu(true)}>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="#0B1020" strokeWidth="1.7" strokeLinecap="round" aria-hidden>
              <path d="M3 6h12M3 12h12" />
            </svg>
          </button>
        </header>
        {menu && (
          <div className="nav-sheet">
            <button type="button" className="nav-sheet-close" aria-label="Cerrar menú" onClick={() => setMenu(false)}>×</button>
            <a href="#modelos" onClick={() => setMenu(false)}>Modelos</a>
            <a href="#como" onClick={() => setMenu(false)}>Cómo funciona</a>
            <a href="#puntos" onClick={() => setMenu(false)}>Puntos</a>
            <a href="#asesor" onClick={() => setMenu(false)}>Asesor IA</a>
            <Link href="/comunidad" onClick={() => setMenu(false)}>Comunidad</Link>
            <Link href="/auth/login" onClick={() => setMenu(false)}>Ingresar</Link>
            <Link href="#referente" className="btn-red" onClick={() => setMenu(false)}>Ser referente</Link>
          </div>
        )}
        <div className="hero-copy" style={{ position: 'relative', flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '40px 24px 96px', gap: 28 }}>
          <h1 style={{ margin: 0, color: '#fff', fontSize: 'clamp(40px, 6vw, 76px)', lineHeight: 1.04, fontWeight: 600, letterSpacing: '-0.035em', maxWidth: 960 }}>
            Comprá tu BYD a través de <em style={{ fontWeight: 400 }}>quien ya maneja uno</em>
          </h1>
          <p style={{ margin: 0, color: '#fff', fontSize: 19, lineHeight: 1.5, maxWidth: 560 }}>
            Los dueños BYD te asesoran, reservás online y retirás en la concesionaria oficial.
          </p>
          <div className="hero-models" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '8px 20px', color: '#fff', fontSize: 13, fontWeight: 500 }}>
            {FEATURED.map((m) => <span key={m.slug}>{m.shortName}</span>)}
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
            <div key={id} className={id === 'modelo' ? undefined : 'search-extra'} style={{ position: 'relative', flex: '1 1 170px', display: 'flex' }}>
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
                  {id === 'modelo' && <span style={{ padding: '8px 10px 4px', fontSize: 12, color: '#5B6277' }}>Elegí un modelo</span>}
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
          <a href="#modelos" className="search-btn" style={{ flex: '0 0 auto', display: 'inline-flex', alignItems: 'center', gap: 8, height: 52, padding: '0 28px', borderRadius: 999, background: '#0B1020', color: '#fff', fontSize: 15, fontWeight: 600 }}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" aria-hidden>
              <circle cx="7" cy="7" r="4.5" />
              <path d="M10.5 10.5L14 14" />
            </svg>
            <span className="search-text">Buscar</span>
          </a>
        </div>

        <div className="stats-row">
          {[
            { n: '[N]', l: 'Dueños BYD activos como referentes en Argentina', s: 'Desde octubre de 2025' },
            { n: 'USD [—]', l: 'Pagado en comisiones a referentes', s: 'Acumulado 2026' },
            { n: '[—]%', l: 'Más rápido que la compra tradicional', s: 'Tiempo promedio' },
            { n: 'USD [—]', l: 'Comisión promedio por venta cerrada', s: 'Lo que gana el referente' },
          ].map((s) => (
            <div key={s.l} style={{ flex: '1 1 240px', padding: '28px 24px', display: 'flex', flexDirection: 'column', gap: 6 }}>
              <span style={{ fontSize: 40, fontWeight: 600, letterSpacing: '-0.03em' }}>{s.n}</span>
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
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-start', justifyContent: 'space-between', gap: 40 }}>
          <h2 style={{ margin: 0, flex: '1 1 560px', fontSize: 'clamp(32px, 4vw, 52px)', lineHeight: 1.1, fontWeight: 500, letterSpacing: '-0.03em', maxWidth: 760 }}>
            Un dueño BYD te cuenta cómo es, sin vendedor de por medio
          </h2>
          <div style={{ flex: '0 1 320px', display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ display: 'flex' }}>
              {[['M', '#0B1020'], ['S', '#3A4A8C'], ['L', '#C2000F']].map(([l, bg], i) => (
                <span key={l} style={{ width: 40, height: 40, borderRadius: '50%', background: bg, color: '#fff', display: 'grid', placeItems: 'center', fontSize: 14, fontWeight: 600, border: '2px solid #fff', marginLeft: i ? -10 : 0 }}>{l}</span>
              ))}
            </div>
            <p style={{ margin: 0, fontSize: 15, lineHeight: 1.55, color: '#5B6277' }}>Cada referente maneja el modelo que recomienda. Te muestran el auto, te acompañan en la reserva y siguen ahí después del retiro.</p>
          </div>
        </div>
        <div style={{ height: 1, background: '#E3E6F0' }} />
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
          <div style={{ position: 'relative', flex: '1 1 360px', minHeight: 480, borderRadius: 24, overflow: 'hidden', background: '#F1F3FB' }}>
            <img src={IMG.song} alt="BYD Song Pro DM-i" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
            <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, padding: '72px 28px 28px', background: 'rgba(8,10,20,0.55)', color: '#fff', fontSize: 17, lineHeight: 1.45, fontWeight: 500 }}>Retirás tu auto en la concesionaria oficial, con la garantía de BYD.</div>
          </div>
          <div style={{ position: 'relative', flex: '1.6 1 520px', minHeight: 480, borderRadius: 24, overflow: 'hidden', background: '#F1F3FB' }}>
            <img src={IMG.shark} alt="BYD Shark" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
            <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, padding: '72px 28px 28px', background: 'rgba(8,10,20,0.55)', color: '#fff', fontSize: 17, lineHeight: 1.45, fontWeight: 500 }}>Garantía de 6 años o 150.000 km, y 8 años para la batería.</div>
          </div>
        </div>
      </section>

      <section id="como" style={{ maxWidth: 1280, width: '100%', margin: '0 auto', display: 'flex', flexWrap: 'wrap', gap: 56, alignItems: 'center' }}>
        <div style={{ flex: '1 1 460px', display: 'flex', flexDirection: 'column', gap: 28 }}>
          <span className="eyebrow" style={{ marginBottom: 0 }}>Cómo funciona</span>
          <h2 className="h2">Comprá en 4 pasos con un dueño BYD de tu lado</h2>
          <div>
            {[
              ['(01)', 'Conocé a un dueño BYD cerca tuyo', 'Te conectamos con alguien de tu zona que ya maneja ese modelo.'],
              ['(02)', 'Reservás online con su código', ''],
              ['(03)', 'Retirás en la concesionaria oficial', ''],
              ['(04)', 'El referente cobra su comisión y suma puntos', ''],
            ].map(([n, t, p], i) => (
              <div key={n} style={{ display: 'flex', gap: 24, padding: '20px 0', borderTop: i === 0 ? '2px solid #0B1020' : '1px solid #E3E6F0', borderBottom: i === 3 ? '1px solid #E3E6F0' : undefined }}>
                <span style={{ fontSize: 13, color: '#5B6277', paddingTop: 3 }}>{n}</span>
                <div>
                  <div style={{ fontSize: 18, fontWeight: 600 }}>{t}</div>
                  {p ? <p style={{ margin: '6px 0 0', fontSize: 14, lineHeight: 1.55, color: '#5B6277', maxWidth: 400 }}>{p}</p> : null}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div style={{ flex: '1 1 460px', borderRadius: 24, overflow: 'hidden', minHeight: 520, position: 'relative', background: '#F1F3FB' }}>
          <img src={IMG.dolphin} alt="BYD Dolphin Mini y Atto 3 en la ciudad" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
      </section>

      <section id="calculadora" style={{ maxWidth: 1280, width: '100%', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 32 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 760 }}>
          <span className="eyebrow" style={{ marginBottom: 0 }}>Calculadora de ingresos</span>
          <h2 className="h2">Un BYD recomendado por mes te suma un sueldo extra en dólares</h2>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
          <div className="card" style={{ flex: '1.1 1 460px', padding: 32, display: 'flex', flexDirection: 'column', gap: 24 }}>
            <div style={{ fontSize: 22, fontWeight: 600, letterSpacing: '-0.02em' }}>¿Cuánto podrías ganar?</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <span style={{ fontSize: 13, color: '#5B6277' }}>Modelo que más recomendás</span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {FEATURED.map((m) => (
                  <button key={m.slug} onClick={() => setCalc(m)} style={{ height: 44, padding: '0 18px', borderRadius: 999, border: calc.slug === m.slug ? 0 : '1px solid #E3E6F0', background: calc.slug === m.slug ? '#0B1020' : '#fff', color: calc.slug === m.slug ? '#fff' : '#0B1020', fontSize: 14, fontWeight: 600 }}>
                    {m.shortName}
                  </button>
                ))}
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14 }}>
                <label htmlFor="refs-range" style={{ color: '#5B6277' }}>Personas que te consultan por año</label>
                <strong>{refs} referidos</strong>
              </div>
              <input id="refs-range" type="range" min={1} max={36} value={refs} onChange={(e) => setRefs(+e.target.value)} style={{ width: '100%', accentColor: '#0B1020', height: 24, margin: 0 }} />
            </div>
            <a href="#referente" className="btn-red" style={{ alignSelf: 'flex-start', height: 52, padding: '0 28px' }}>Quiero ser referente</a>
          </div>
          <div style={{ flex: '1 1 400px', background: '#0A1030', color: '#fff', borderRadius: 24, padding: 32, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 28 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <span style={{ fontSize: 13, color: '#AEB6D6' }}>Ganancia anual estimada</span>
              <span style={{ fontSize: 64, fontWeight: 600, letterSpacing: '-0.035em', lineHeight: 1 }}>USD {formatUsd(total)}</span>
              <span style={{ fontSize: 14, color: '#AEB6D6' }}>Más {formatUsd(sales * calc.points)} pts para servicios o tu próximo BYD.</span>
            </div>
            <div>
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
        </div>
      </section>

      <section id="puntos" style={{ maxWidth: 1280, width: '100%', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 32 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 760 }}>
          <span className="eyebrow" style={{ marginBottom: 0 }}>Puntos y recompensas</span>
          <h2 className="h2">Cada recomendación suma. Los puntos se canjean por tu BYD</h2>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
          <div style={{ flex: '1 1 360px', background: '#F1F3FB', borderRadius: 24, padding: 32, display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ fontSize: 20, fontWeight: 600 }}>Niveles</div>
            {LEVELS.filter((l) => l.id !== 'platino').map((t) => (
              <div key={t.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: '#fff', borderRadius: 16, padding: '16px 20px' }}>
                <span style={{ fontWeight: 600 }}>{t.label}</span>
                <span style={{ fontSize: 14, color: '#5B6277' }}>{t.sales}</span>
                <span style={{ fontWeight: 600 }}>{t.pct}</span>
              </div>
            ))}
          </div>
          <div className="card" style={{ flex: '1.4 1 480px', padding: 32, display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontSize: 20, fontWeight: 600, marginBottom: 8 }}>Qué podés canjear</div>
            {REWARDS.map((r) => (
              <div key={r.name} style={{ display: 'flex', justifyContent: 'space-between', padding: '16px 0', borderTop: '1px solid #E3E6F0' }}>
                <span>{r.name}</span><span style={{ fontWeight: 600 }}>{r.points.toLocaleString('es-AR')} pts</span>
              </div>
            ))}
          </div>
        </div>

        <div id="ranking" className="card" style={{ padding: 32, display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'baseline', gap: 12, marginBottom: 12 }}>
            <span style={{ fontSize: 22, fontWeight: 600, letterSpacing: '-0.02em' }}>Ranking nacional</span>
            <span style={{ fontSize: 13, color: '#5B6277' }}>Top referentes del mes</span>
          </div>
          {[1, 2, 3, 4].map((n) => (
            <div key={n} style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px 24px', padding: '16px 0', borderTop: '1px solid #E3E6F0', fontSize: 15 }}>
              <span style={{ width: 32, color: '#5B6277' }}>#{n}</span>
              <strong style={{ flex: '1 1 140px' }}>[Nombre]</strong>
              <span style={{ flex: '1 1 100px', color: '#5B6277' }}>[Ciudad]</span>
              <span style={{ flex: '1 1 120px', color: '#5B6277' }}>[Modelo]</span>
              <span style={{ flex: '0 1 90px' }}>[N] ventas</span>
              <span style={{ flex: '0 1 100px', textAlign: 'right', fontWeight: 600 }}>[N] pts</span>
            </div>
          ))}
        </div>
      </section>

      <section id="asesor" style={{ maxWidth: 1280, width: '100%', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 32 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 760 }}>
          <span className="eyebrow" style={{ marginBottom: 0 }}>Asesor inteligente</span>
          <h2 className="h2">¿Qué BYD es el tuyo? La IA lo calcula en segundos</h2>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
          <div className="card" style={{ flex: '1 1 480px', padding: 32, display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <span style={{ fontSize: 22, fontWeight: 600, letterSpacing: '-0.02em' }}>Contame tu estilo de manejo</span>
              <span style={{ fontSize: 14, lineHeight: 1.55, color: '#5B6277' }}>Completá los datos y la IA simula qué modelo te conviene más, cuánto ahorrás frente a la nafta y cuándo recuperás la inversión.</span>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14 }}>
              <Field label="Ciudad">
                <select value={ai.ciudad} onChange={(e) => setAi({ ...ai, ciudad: e.target.value })} style={inp}>{['CABA', 'Córdoba', 'Rosario', 'Mendoza', 'Otra ciudad'].map((c) => <option key={c}>{c}</option>)}</select>
              </Field>
              <Field label="Uso principal">
                <select value={ai.uso} onChange={(e) => setAi({ ...ai, uso: e.target.value as AdvisorProfile['uso'] })} style={inp}>
                  <option value="urbano">Ciudad · tráfico</option>
                  <option value="mixto">Ciudad + ruta</option>
                  <option value="ruta">Ruta / interurbano</option>
                  <option value="campo">Ruta larga / campo</option>
                </select>
              </Field>
              <Field label="Km al trabajo (ida)">
                <input type="number" value={ai.kmIda} placeholder="[km]" onChange={(e) => setAi({ ...ai, kmIda: +e.target.value })} style={inp} />
              </Field>
              <Field label="Km totales por mes">
                <input type="number" value={ai.kmMes} placeholder="[km]" onChange={(e) => setAi({ ...ai, kmMes: +e.target.value })} style={inp} />
              </Field>
              <Field label="Presupuesto (USD)">
                <select value={ai.budgetUsd} onChange={(e) => setAi({ ...ai, budgetUsd: +e.target.value })} style={inp}>
                  <option value={22000}>Hasta USD 25.000</option>
                  <option value={30000}>Hasta USD 32.000</option>
                  <option value={37000}>Hasta USD 38.000</option>
                  <option value={60000}>Sin límite definido</option>
                </select>
              </Field>
              <Field label="¿Cargador en casa?">
                <select value={ai.cargador} onChange={(e) => setAi({ ...ai, cargador: e.target.value as AdvisorProfile['cargador'] })} style={inp}>
                  <option value="si">Sí / puedo instalar</option>
                  <option value="no">No, solo carga pública</option>
                  <option value="garage">Garage compartido</option>
                </select>
              </Field>
            </div>
            <button onClick={runAI} disabled={aiLoading} className="btn-red" style={{ alignSelf: 'flex-start', height: 52, padding: '0 28px', fontSize: 16 }}>{aiLoading ? 'Calculando…' : 'Analizar mi perfil con IA'}</button>
          </div>
          <div style={{ flex: '1 1 400px', background: '#F1F3FB', borderRadius: 24, padding: 32, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 28 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <span style={{ fontSize: 22, fontWeight: 600, letterSpacing: '-0.02em' }}>Recomendación para tu perfil</span>
              {aiResult && !('error' in aiResult) ? (
                <>
                  <h3 style={{ margin: 0, fontSize: 28, fontWeight: 600 }}>BYD {String(aiResult.modelo)}</h3>
                  <span style={{ fontSize: 14, lineHeight: 1.55, color: '#5B6277' }}>{String(aiResult.por_que)}</span>
                </>
              ) : (
                <span style={{ fontSize: 14, lineHeight: 1.55, color: '#5B6277', maxWidth: 360 }}>Completá tu perfil y la IA te dice qué BYD es el tuyo, cuánto ahorrás y cuándo recuperás la inversión.</span>
              )}
              {aiResult && 'error' in aiResult && <span style={{ color: '#C2000F' }}>No se pudo calcular.</span>}
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              {tile('Ahorro anual', money(aiResult?.ahorro_anual_usd))}
              {tile('Recupero', years(aiResult?.años_recupero))}
              {tile('Costo EV por año', money(typeof aiResult?.costo_anual_ev_ars === 'number' ? (aiResult.costo_anual_ev_ars as number) / 1200 : null))}
              {tile('Costo nafta por año', money(typeof aiResult?.costo_anual_nafta_ars === 'number' ? (aiResult.costo_anual_nafta_ars as number) / 1200 : null))}
            </div>
            {aiResult && !('error' in aiResult) && (
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <Link href={`/modelo/${aiResult.slug}`} className="btn-red">Ver ficha</Link>
                <button onClick={talkOwner} className="btn-ghost">Hablar con un dueño</button>
              </div>
            )}
          </div>
        </div>
      </section>

      <section style={{ maxWidth: 1280, width: '100%', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 32 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 760 }}>
          <span className="eyebrow" style={{ marginBottom: 0 }}>Tecnología de confianza</span>
          <h2 className="h2">Vendedores verificados, seguro al instante y batería certificada</h2>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
          <TrustCard badge="RENAPER · SID" title="Verificación de identidad del Estado" body="Cada vendedor pasa por el Sistema de Identidad Digital de RENAPER, con documento y biometría facial en tiempo real. Si la identidad no coincide, la publicación no se activa." items={['DNI y verificación biométrica en vivo', 'Consulta en tiempo real a la base de RENAPER', 'Insignia de verificado visible en cada perfil']} />
          <TrustCard badge="+123Seguro" title="Seguro obligatorio en 2 minutos" body="Al cerrar la operación, el comprador activa el seguro obligatorio sin salir de la plataforma. Cotización instantánea, pago online y póliza digital en el acto." items={['Cotización automática por modelo y zona', 'Póliza emitida al instante, sin trámites']} />
          <TrustCard badge="Battery SoH · OBD" title="Estado real de la batería, certificado" body="Un mecánico autorizado BYD conecta un lector OBD y emite el informe de salud de la batería. Sabés cuánta capacidad real tiene antes de comprar." items={['Excelente ≥90% · Buena ≥80% · Regular ≥70%', 'Informe con número de serie y fecha de emisión', 'Insignia visible en la tarjeta del anuncio']} />
        </div>
      </section>

      <section id="referente" style={{ maxWidth: 1280, width: '100%', margin: '0 auto', display: 'flex', flexWrap: 'wrap', gap: 16 }}>
        <div style={{ flex: '1 1 360px', background: '#F1F3FB', borderRadius: 24, padding: 40, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 48, minHeight: 360 }}>
          <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: '-0.02em' }}>BYD Drivers</div>
          <p style={{ margin: 0, fontSize: 28, lineHeight: 1.3, fontWeight: 500, letterSpacing: '-0.02em' }}>“Recomiendo mi Song Pro porque me encanta. Que encima me paguen por hacerlo es absurdo.”</p>
          <div style={{ fontSize: 15 }}><strong>Lucía F.</strong> <span style={{ color: '#5B6277' }}>referente · Mendoza</span></div>
        </div>
        <div className="card" style={{ flex: '1 1 420px', padding: 40, display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <h3 style={{ margin: 0, fontSize: 32, fontWeight: 500, letterSpacing: '-0.025em' }}>Activar mi panel</h3>
            <p style={{ margin: 0, fontSize: 15, lineHeight: 1.55, color: '#5B6277' }}>Si ya manejás un BYD, en 2 minutos tenés tu link de referente activo. Sin trámites, sin aprobación.</p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14 }}>
            <Field label="Nombre"><input placeholder="Martín" value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} style={inp} /></Field>
            <Field label="Apellido"><input placeholder="Gómez" value={form.apellido} onChange={(e) => setForm({ ...form, apellido: e.target.value })} style={inp} /></Field>
            <Field label="Email" wide><input placeholder="martin@email.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} style={inp} /></Field>
            <Field label="Modelo que manejás">
              <select value={form.modelo} onChange={(e) => setForm({ ...form, modelo: e.target.value })} style={inp}>
                {FEATURED.map((m) => <option key={m.slug}>{m.shortName}</option>)}
              </select>
            </Field>
            <Field label="Ciudad">
              <select value={form.ciudad} onChange={(e) => setForm({ ...form, ciudad: e.target.value })} style={inp}>
                {['CABA', 'Córdoba', 'Rosario', 'Mendoza', 'Otra ciudad'].map((c) => <option key={c}>{c}</option>)}
              </select>
            </Field>
          </div>
          <Link href="/dueno" className="btn-red" style={{ alignSelf: 'flex-start', height: 52, padding: '0 28px', fontSize: 16 }}>Activar mi link de referente</Link>
        </div>
      </section>

      <section style={{ maxWidth: 1280, width: '100%', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 32 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 760 }}>
          <span className="eyebrow" style={{ marginBottom: 0 }}>Por qué BYD</span>
          <h2 className="h2">Respaldo oficial de BYD Argentina</h2>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
          {[
            ['6 años', 'Garantía del vehículo, hasta 150.000 km.'],
            ['8 años', 'Garantía de batería y motor.'],
            ['1.000 km', 'Autonomía combinada del Song Pro DM-i híbrido enchufable.'],
          ].map(([n, p]) => (
            <div key={n} style={{ flex: '1 1 280px', background: '#F1F3FB', borderRadius: 24, padding: 32, display: 'flex', flexDirection: 'column', gap: 10 }}>
              <span style={{ fontSize: 56, fontWeight: 600, letterSpacing: '-0.035em', lineHeight: 1 }}>{n}</span>
              <span style={{ fontSize: 15, lineHeight: 1.5, color: '#5B6277' }}>{p}</span>
            </div>
          ))}
        </div>
      </section>

      <section style={{ maxWidth: 1280, width: '100%', margin: '0 auto', display: 'flex', flexWrap: 'wrap', gap: 16 }}>
        <div className="card" style={{ flex: '1 1 460px', padding: 40, display: 'flex', flexDirection: 'column', gap: 20 }}>
          <span style={{ alignSelf: 'flex-start', background: '#F1F3FB', borderRadius: 999, padding: '6px 14px', fontSize: 13, fontWeight: 600 }}>Para dueños BYD</span>
          <h3 style={{ margin: 0, fontSize: 32, lineHeight: 1.15, fontWeight: 500, letterSpacing: '-0.025em' }}>Convertí tu BYD en una segunda fuente de ingresos</h3>
          <p style={{ margin: 0, fontSize: 15, lineHeight: 1.55, color: '#5B6277', maxWidth: 420 }}>Sumate al programa de referentes. Compartís tu link, recomendás, cobrás. Sin metas, sin presión.</p>
          <a href="#referente" className="btn-red" style={{ alignSelf: 'flex-start', height: 52, padding: '0 28px', fontSize: 16 }}>Ser referente</a>
        </div>
        <div className="card" style={{ flex: '1 1 460px', padding: 40, display: 'flex', flexDirection: 'column', gap: 20 }}>
          <span style={{ alignSelf: 'flex-start', background: '#F1F3FB', borderRadius: 999, padding: '6px 14px', fontSize: 13, fontWeight: 600 }}>Para compradores</span>
          <h3 style={{ margin: 0, fontSize: 32, lineHeight: 1.15, fontWeight: 500, letterSpacing: '-0.025em' }}>Comprá tu BYD con la guía de quien ya lo maneja</h3>
          <p style={{ margin: 0, fontSize: 15, lineHeight: 1.55, color: '#5B6277', maxWidth: 420 }}>Te conectamos con un referente en tu zona. Conocés el auto real, reservás online y retirás en la concesionaria oficial.</p>
          <a href="#modelos" className="btn-red" style={{ alignSelf: 'flex-start', height: 52, padding: '0 28px', fontSize: 16 }}>Ver modelos</a>
        </div>
      </section>

      <SiteFooter />
    </div>
  )
}

function Field({ label, children, wide }: { label: string; children: React.ReactNode; wide?: boolean }) {
  return (
    <div style={{ flex: wide ? '1 1 100%' : '1 1 180px', display: 'flex', flexDirection: 'column' }}>
      <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13, color: '#5B6277' }}>
        {label}
        {children}
      </label>
    </div>
  )
}

function TrustCard({ badge, title, body, items }: { badge: string; title: string; body: string; items: string[] }) {
  return (
    <div style={{ flex: '1 1 340px', background: '#F1F3FB', borderRadius: 24, padding: 32, display: 'flex', flexDirection: 'column', gap: 16 }}>
      <span style={{ alignSelf: 'flex-start', background: '#fff', borderRadius: 999, padding: '6px 14px', fontSize: 13, fontWeight: 600 }}>{badge}</span>
      <div style={{ fontSize: 22, fontWeight: 600, letterSpacing: '-0.02em' }}>{title}</div>
      <p style={{ margin: 0, fontSize: 14, lineHeight: 1.55, color: '#5B6277' }}>{body}</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, paddingTop: 16, borderTop: '1px solid #D9DDEC', fontSize: 14 }}>
        {items.map((item) => (
          <div key={item} style={{ display: 'flex', gap: 10 }}><Check /><span>{item}</span></div>
        ))}
      </div>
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

const inp: React.CSSProperties = {
  width: '100%',
  height: 48,
  padding: '0 14px',
  background: '#fff',
  border: '1px solid #E3E6F0',
  borderRadius: 12,
  fontFamily: 'inherit',
  fontSize: 15,
  color: '#0B1020',
  outline: 'none',
}
