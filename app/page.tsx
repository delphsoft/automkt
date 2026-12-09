'use client'
import { useMemo, useState } from 'react'
import Link from 'next/link'
import toast from 'react-hot-toast'
import SiteFooter from '@/components/SiteFooter'
import { CALC_CLOSE_RATE, FEATURED, IMG, LEVELS, REWARDS, formatUsd, type CatalogModel } from '@/lib/catalog'
import { type AdvisorProfile } from '@/lib/advisor'
import { useReferralStore } from '@/store/referral'

type SFId = 'modelo' | 'tipo' | 'presupuesto' | 'ubicacion' | 'referente'

const SEARCH_FIELDS: { id: SFId; label: string }[] = [
  { id: 'modelo', label: 'Modelo' },
  { id: 'tipo', label: 'Tipo' },
  { id: 'presupuesto', label: 'Presupuesto' },
  { id: 'ubicacion', label: 'Ubicación' },
  { id: 'referente', label: 'Código de referente' },
]

export default function Home() {
  const { code, setCode } = useReferralStore()
  const [openSF, setOpenSF] = useState<SFId | null>(null)
  const [sf, setSF] = useState<Record<SFId, string>>({
    modelo: 'Todos los BYD',
    tipo: 'EV · PHEV',
    presupuesto: 'USD 22k — 60k',
    ubicacion: 'CABA + GBA',
    referente: code || '¿Te recomendaron?',
  })
  const [refCode, setRefCode] = useState(code)
  const [calc, setCalc] = useState(FEATURED[3] ?? FEATURED[0])
  const [refs, setRefs] = useState(6)
  const [ai, setAi] = useState<AdvisorProfile>({
    ciudad: 'CABA',
    uso: 'urbano',
    kmIda: 20,
    kmMes: 1500,
    budgetUsd: 30000,
    cargador: 'si',
    extra: '',
  })
  const [aiLoading, setAiLoading] = useState(false)
  const [aiResult, setAiResult] = useState<Record<string, unknown> | null>(null)
  const [form, setForm] = useState({ nombre: '', apellido: '', email: '', modelo: 'BYD Song Pro DM-i', ciudad: 'CABA' })

  const sales = Math.round(refs * CALC_CLOSE_RATE)
  const total = sales * calc.commissionUsd
  const options: Record<SFId, string[]> = {
    modelo: ['Todos los BYD', ...FEATURED.map((m) => m.shortName)],
    tipo: ['EV · PHEV', '100% Eléctrico', 'Híbrido enchufable'],
    presupuesto: ['USD 22k — 60k', 'USD 22k — 28k', 'USD 28k — 38k', 'USD 38k — 60k'],
    ubicacion: ['CABA + GBA', 'CABA', 'Córdoba', 'Rosario', 'Mendoza', 'Toda Argentina'],
    referente: [],
  }

  const filtered = useMemo(() => {
    return FEATURED.filter((m) => {
      if (sf.modelo !== 'Todos los BYD' && m.shortName !== sf.modelo) return false
      if (sf.tipo === '100% Eléctrico' && m.powertrain !== 'BEV') return false
      if (sf.tipo === 'Híbrido enchufable' && m.powertrain !== 'PHEV') return false
      const p = m.priceUsd
      if (sf.presupuesto === 'USD 22k — 28k' && (p < 22000 || p > 28000)) return false
      if (sf.presupuesto === 'USD 28k — 38k' && (p < 28000 || p > 38000)) return false
      if (sf.presupuesto === 'USD 38k — 60k' && (p < 38000 || p > 60000)) return false
      return true
    })
  }, [sf])

  const pick = (id: SFId, val: string) => {
    setSF((p) => ({ ...p, [id]: val }))
    setOpenSF(null)
  }

  const runAI = async () => {
    setAiLoading(true)
    setAiResult(null)
    try {
      const res = await fetch('/api/advisor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ profile: ai }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'error')
      setAiResult(data.verdict)
    } catch {
      setAiResult({ error: true })
    }
    setAiLoading(false)
  }

  const talkOwner = async () => {
    const res = await fetch('/api/lead', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        city: ai.ciudad,
        modelSlug: (aiResult as { slug?: string } | null)?.slug,
        referrerCode: refCode,
        profile: ai,
        summary: (aiResult as { narrativa?: string } | null)?.narrativa,
      }),
    })
    const data = await res.json()
    toast.success(data.demo ? 'Lead de demo guardado. Un dueño te contacta en el flujo real.' : 'Lead enviado.')
  }

  const activate = async () => {
    if (!form.nombre || !form.email) {
      toast.error('Completá nombre y email')
      return
    }
    toast.success('Alta de referente en modo demo. Validación de dueño y RENAPER: próximamente.')
    window.location.href = '/dueno'
  }

  const modelThumbs = [IMG.dolphin, IMG.yuan, IMG.atto, IMG.song, IMG.shark]

  return (
    <div style={{
      background: 'radial-gradient(1200px 600px at 80% -10%,rgba(230,0,18,.10),transparent 60%),radial-gradient(900px 500px at -10% 30%,rgba(255,180,120,.04),transparent 60%),var(--bg)',
      minHeight: '100vh',
    }}>
      <div className="page-wrap" style={{ paddingTop: 28, position: 'relative', zIndex: 10 }}>
        <div style={{
          position: 'relative', borderRadius: 28, aspectRatio: '16/8', minHeight: 520,
          border: '1px solid rgba(255,255,255,0.08)',
          boxShadow: '0 60px 120px -40px rgba(0,0,0,0.7)',
          overflow: 'hidden',
        }}>
          <img src={IMG.hero} alt="BYD en Buenos Aires" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 40%' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg,rgba(8,8,10,.2) 0%,rgba(8,8,10,.08) 35%,rgba(8,8,10,.72) 82%,rgba(8,8,10,.9) 100%)' }} />
          <div style={{ position: 'absolute', left: 0, right: 0, top: '16%', textAlign: 'center', padding: '0 24px', zIndex: 3 }}>
            <h1 style={{ fontSize: 'clamp(34px,5.2vw,72px)', fontWeight: 700, letterSpacing: '-0.035em', lineHeight: 1.02, textShadow: '0 2px 30px rgba(0,0,0,0.55)' }}>
              Comprá tu BYD a través<br />
              de quien{' '}
              <em style={{ fontStyle: 'italic', background: 'linear-gradient(180deg,#fff 0%,#ff8a98 130%)', WebkitBackgroundClip: 'text', backgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                ya maneja uno
              </em>.
            </h1>
            <p style={{ marginTop: 22, fontSize: 'clamp(15px,1.3vw,19px)', color: 'rgba(255,255,255,0.83)', maxWidth: 640, marginInline: 'auto' }}>
              Un dueño real te muestra el auto, te acompaña en la reserva y sigue después del retiro.
              Entrega, patentamiento y garantía en la concesionaria oficial.
            </p>
            <div style={{ marginTop: 18, display: 'inline-flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center', color: 'rgba(255,255,255,0.65)', fontSize: 13, fontFamily: 'Geist Mono, monospace' }}>
              {FEATURED.map((m) => <span key={m.slug}>{m.shortName.toUpperCase()}</span>)}
            </div>
          </div>
        </div>
      </div>

      {openSF && <div onClick={() => setOpenSF(null)} style={{ position: 'fixed', inset: 0, zIndex: 19 }} />}

      <div className="page-wrap" style={{ marginTop: -36, position: 'relative', zIndex: 20 }}>
        <div className="search-pill">
          <div style={{ display: 'flex', flex: 1, minWidth: 0, flexWrap: 'wrap' }}>
            {SEARCH_FIELDS.map((field, i) => (
              <div
                key={field.id}
                onClick={() => setOpenSF((p) => (p === field.id ? null : field.id))}
                style={{
                  flex: 1, minWidth: 140, padding: '16px 18px', display: 'flex', flexDirection: 'column', gap: 3,
                  position: 'relative',
                  borderRight: i < SEARCH_FIELDS.length - 1 ? '1px solid rgba(255,255,255,0.08)' : 'none',
                  cursor: 'pointer',
                  background: openSF === field.id ? 'rgba(255,255,255,0.06)' : 'transparent',
                }}
              >
                <span style={{ fontSize: 11, fontWeight: 600, color: openSF === field.id ? '#ff4d5a' : 'rgba(255,255,255,0.5)', letterSpacing: '0.07em', textTransform: 'uppercase', fontFamily: 'Geist Mono, monospace' }}>
                  {field.label}
                </span>
                <span style={{ fontSize: 13, fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {field.id === 'referente' ? (refCode || sf.referente) : sf[field.id]}
                </span>
                {openSF === field.id && (
                  <div style={{ position: 'absolute', top: 'calc(100% + 10px)', left: 0, minWidth: 260, background: '#0e0e12', border: '1px solid rgba(255,255,255,0.20)', borderRadius: 14, padding: 6, zIndex: 9999, boxShadow: '0 20px 60px -10px rgba(0,0,0,0.9)' }}>
                    {field.id === 'referente' ? (
                      <>
                        <input
                          value={refCode}
                          placeholder="BYD-ABC123"
                          onChange={(e) => {
                            const v = e.target.value.toUpperCase()
                            setRefCode(v)
                            setCode(v)
                            setSF((p) => ({ ...p, referente: v || '¿Te recomendaron?' }))
                          }}
                          onClick={(e) => e.stopPropagation()}
                          style={{ width: '100%', padding: '8px 10px', background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 8, fontFamily: 'Geist Mono, monospace', fontSize: 12, color: '#f2f2f4', outline: 'none' }}
                        />
                        <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)', margin: '6px 4px' }}>Ingresá el código del dueño BYD.</p>
                      </>
                    ) : field.id === 'modelo' ? (
                      options.modelo.map((opt, idx) => (
                        <button key={opt} onClick={() => pick('modelo', opt)} style={{ display: 'flex', alignItems: 'center', gap: 10, width: '100%', textAlign: 'left', padding: '9px 10px', background: 'transparent', border: 'none', color: sf.modelo === opt ? '#ff4d5a' : 'rgba(255,255,255,0.65)', fontSize: 13, borderRadius: 6 }}>
                          <div style={{ width: 48, height: 32, borderRadius: 6, overflow: 'hidden', background: idx === 0 ? '#E60012' : 'rgba(255,255,255,0.08)', display: 'grid', placeItems: 'center' }}>
                            {idx === 0 ? <span style={{ fontWeight: 800, fontSize: 9, color: '#fff' }}>BYD</span> : <img src={modelThumbs[idx - 1]} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />}
                          </div>
                          {opt}
                        </button>
                      ))
                    ) : (
                      options[field.id].map((opt) => (
                        <button key={opt} onClick={() => pick(field.id, opt)} style={{ display: 'block', width: '100%', textAlign: 'left', padding: '10px 12px', background: 'transparent', border: 'none', color: sf[field.id] === opt ? '#ff4d5a' : 'rgba(255,255,255,0.65)', fontSize: 13, borderRadius: 6 }}>
                          {opt}
                        </button>
                      ))
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
          <Link href="#modelos" style={{ width: 60, minHeight: 56, display: 'grid', placeItems: 'center', background: '#E60012', color: '#fff', borderRadius: '0 999px 999px 0', flexShrink: 0, textDecoration: 'none' }} aria-label="Buscar">
            →
          </Link>
        </div>
      </div>

      <div className="page-wrap">
        <div className="stats-row">
          {[
            { n: 'Dueños reales', l: 'Quien ya maneja un BYD te muestra el auto y te acompaña', s: 'Sin métrica inventada' },
            { n: 'USD 500', l: 'Reserva online. El resto se paga en la concesionaria', s: 'Definido en el diseño' },
            { n: 'Oficial', l: 'Entrega, patentamiento y garantía de la marca', s: 'Concesionaria oficial' },
            { n: '~3%', l: 'Comisión fija por modelo al referente, al entregar', s: 'Acuerdo por marca pendiente' },
          ].map((stat, i) => (
            <div key={stat.n} style={{ padding: '36px 28px', borderRight: i < 3 ? '1px solid var(--border)' : 'none' }}>
              <div style={{ fontSize: 32, fontWeight: 700, letterSpacing: '-0.03em', lineHeight: 1 }}>{stat.n}</div>
              <div style={{ fontSize: 13, color: 'var(--text-2)', lineHeight: 1.4, marginTop: 8 }}>{stat.l}</div>
              <div style={{ fontSize: 11, color: 'var(--text-3)', fontFamily: 'Geist Mono, monospace', marginTop: 8, letterSpacing: '0.05em', textTransform: 'uppercase' }}>{stat.s}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="page-wrap section" id="modelos">
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 24, marginBottom: 36, flexWrap: 'wrap' }}>
          <div>
            <div className="eyebrow">Catálogo BYD <span style={{ color: 'var(--text-3)' }}>/ activos</span></div>
            <h2 className="h2">La gama. Reservás online,<br />retirás en concesionario.</h2>
          </div>
          <p style={{ color: 'var(--text-2)', fontSize: 16, maxWidth: 420 }}>
            Garantía oficial de la marca, según ficha de cada modelo. La de 8 años del sistema híbrido está confirmada para el Seal U.
          </p>
        </div>
        <div className="model-grid">
          {filtered.map((m) => <ModelCard key={m.slug} m={m} />)}
        </div>
        <p style={{ marginTop: 18, fontSize: 13, color: 'var(--text-3)' }}>
          También en catálogo: <Link href="/modelo/seal-5">Seal 5 DM-i</Link> · <Link href="/modelo/seal-u">Seal U DM-i</Link>.
          Geely y Leapmotor están en base con programa apagado hasta acuerdo.
        </p>
      </div>

      <div className="page-wrap section" id="como">
        <div className="eyebrow">El modelo <span style={{ color: 'var(--text-3)' }}>/ Cómo funciona</span></div>
        <h2 className="h2" style={{ marginBottom: 36 }}>Sin vendedor de concesionario.<br />Con un dueño BYD de tu lado.</h2>
        <div className="two-col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          {[
            { n: '01 / 04', actor: 'Comprador interesado', h: 'Conocé un dueño BYD cerca tuyo.', p: 'Te conectamos con alguien que ya maneja ese auto. Hablás, lo ves, lo manejás si querés.', rk: 'Tiempo para match', rv: '< 24 hs (objetivo)' },
            { n: '02 / 04', actor: 'Vos · comprador', h: 'Reservás online con el código del referente.', p: 'Elegís versión y color. Pagás la reserva de USD 500. El código queda asociado a tu compra.', rk: 'Reserva', rv: 'USD 500' },
            { n: '03 / 04', actor: 'Concesionario oficial', h: 'Retirás el auto donde corresponde.', p: 'Patentamiento (registración) y entrega en la red oficial. La garantía es de la marca.', rk: 'Trámite', rv: 'Patentamiento' },
            { n: '04 / 04', actor: 'Referente · dueño BYD', h: 'El referente cobra comisión + puntos.', p: 'Cuando te entregan el auto, el dueño que te asesoró cobra. Si se revierte la venta, el ranking descuenta puntos.', rk: 'Pago', rv: 'Post-entrega' },
          ].map((step) => (
            <div key={step.n} className="card" style={{ padding: '28px 30px', position: 'relative' }}>
              <span style={{ position: 'absolute', top: 24, right: 30, fontFamily: 'Geist Mono, monospace', color: 'var(--text-3)', fontSize: 12 }}>{step.n}</span>
              <div style={{ display: 'inline-flex', padding: '4px 10px', background: 'rgba(230,0,18,0.10)', border: '1px solid rgba(230,0,18,0.20)', color: 'var(--byd-red-2)', borderRadius: 999, fontSize: 11, fontFamily: 'Geist Mono, monospace', textTransform: 'uppercase', marginBottom: 14 }}>{step.actor}</div>
              <h4 style={{ fontSize: 22, fontWeight: 600, letterSpacing: '-0.02em', margin: '0 0 8px' }}>{step.h}</h4>
              <p style={{ color: 'var(--text-2)', fontSize: 14 }}>{step.p}</p>
              <div style={{ marginTop: 16, paddingTop: 14, borderTop: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'var(--text-3)', fontFamily: 'Geist Mono, monospace' }}>
                <span>{step.rk}</span><span style={{ color: 'var(--text)' }}>{step.rv}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="page-wrap section">
        <div className="eyebrow">Calculadora <span style={{ color: 'var(--text-3)' }}>/ Cuánto ganás</span></div>
        <h2 className="h2" style={{ marginBottom: 36 }}>Un BYD recomendado por mes<br />te suma un sueldo extra en dólares.</h2>
        <div className="two-col" style={{ display: 'grid', gridTemplateColumns: '1.05fr 1fr', gap: 16 }}>
          <div className="card" style={{ padding: 32 }}>
            <h3 style={{ margin: '0 0 24px', fontSize: 22 }}>¿Cuánto podrías ganar?</h3>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 22 }}>
              {FEATURED.map((m) => (
                <button key={m.slug} onClick={() => setCalc(m)} style={{ padding: '8px 14px', borderRadius: 999, background: calc.slug === m.slug ? '#fff' : 'var(--surface)', border: '1px solid var(--border)', fontSize: 12, color: calc.slug === m.slug ? '#0a0a0c' : 'var(--text-2)', fontFamily: 'Geist Mono, monospace' }}>
                  {m.shortName}
                </button>
              ))}
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: 'var(--text-2)', marginBottom: 8 }}>
              <span>Personas que te consultan por año</span>
              <span style={{ fontFamily: 'Geist Mono, monospace', color: 'var(--text)' }}>{refs} referidos</span>
            </div>
            <input type="range" min={1} max={36} value={refs} onChange={(e) => setRefs(+e.target.value)} style={{ width: '100%', accentColor: 'var(--byd-red)', marginBottom: 18 }} />
            <p style={{ fontSize: 12, color: 'var(--text-3)', marginBottom: 18 }}>La calculadora supone 55% de cierre sobre referidos (propuesta, sin dato real).</p>
            <Link href="/dueno" className="btn-red" style={{ width: '100%', justifyContent: 'center' }}>Quiero ser referente →</Link>
          </div>
          <div style={{ background: 'linear-gradient(180deg,rgba(230,0,18,0.10),rgba(230,0,18,0.02))', border: '1px solid rgba(230,0,18,0.18)', borderRadius: 16, padding: 32 }}>
            <div style={{ fontSize: 13, color: 'var(--text-3)', fontFamily: 'Geist Mono, monospace', textTransform: 'uppercase', marginBottom: 10 }}>Estimación anual</div>
            <div style={{ fontSize: 56, fontWeight: 700, letterSpacing: '-0.035em', lineHeight: 1 }}>
              <span style={{ fontSize: 22, color: 'var(--text-2)' }}>USD </span>{formatUsd(total)}
            </div>
            <div style={{ fontSize: 13, color: 'var(--text-2)', margin: '12px 0 20px' }}>Más {formatUsd(sales * calc.points)} pts. Comisión fija USD {formatUsd(calc.commissionUsd)} · +{calc.points} pts.</div>
            {[
              ['Referidos / año', String(refs)],
              ['Cierres estimados (55%)', `${sales} ventas`],
              ['Comisión por venta', `USD ${formatUsd(calc.commissionUsd)}`],
              ['Total anual', `USD ${formatUsd(total)}`],
            ].map(([k, v]) => (
              <div key={k} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, padding: '10px 0', borderBottom: '1px solid var(--border)', color: 'var(--text-2)' }}>
                <span>{k}</span><span style={{ fontFamily: 'Geist Mono, monospace', color: 'var(--text)' }}>{v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="page-wrap section">
        <div className="eyebrow">Puntos y ranking</div>
        <h2 className="h2" style={{ marginBottom: 28 }}>Canjeás puntos. El diseño muestra niveles.</h2>
        <div className="two-col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          <div className="card" style={{ padding: 28 }}>
            {LEVELS.map((t) => (
              <div key={t.id} style={{ display: 'flex', gap: 12, padding: '10px 0', borderBottom: '1px solid var(--border)', fontSize: 14 }}>
                <strong style={{ width: 80 }}>{t.label}</strong>
                <span style={{ color: 'var(--text-3)' }}>{t.sales}</span>
                <span style={{ marginLeft: 'auto', fontFamily: 'Geist Mono, monospace', color: 'var(--gold)' }}>{t.pct}</span>
              </div>
            ))}
            <p style={{ fontSize: 12, color: 'var(--text-3)', marginTop: 14 }}>Pendiente: monto fijo por versión o porcentaje por nivel. Hoy la web usa monto fijo; el % no se aplica.</p>
          </div>
          <div className="card" style={{ padding: 28 }}>
            {REWARDS.map((r) => (
              <div key={r.name} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid var(--border)', fontSize: 14, color: 'var(--text-2)' }}>
                <span>{r.name}</span>
                <span style={{ color: 'var(--byd-red-2)', fontFamily: 'Geist Mono, monospace' }}>+{r.points.toLocaleString('es-AR')}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="page-wrap section" id="asesor">
        <div className="eyebrow">Asesor inteligente</div>
        <h2 className="h2" style={{ marginBottom: 12 }}>¿Qué BYD es el tuyo?</h2>
        <p style={{ color: 'var(--text-2)', marginBottom: 28, maxWidth: 640 }}>El veredicto sale de reglas sobre las fichas. La IA, si hay clave en el servidor, solo lo explica. El texto viaja a Anthropic; está en la política de privacidad.</p>
        <div className="advisor-grid card" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', overflow: 'hidden' }}>
          <div style={{ padding: 36, borderRight: '1px solid var(--border)', display: 'grid', gap: 12 }}>
            <label style={lab}>Ciudad
              <select value={ai.ciudad} onChange={(e) => setAi({ ...ai, ciudad: e.target.value })} style={inp}>
                {['CABA', 'GBA', 'Córdoba', 'Rosario', 'Mendoza'].map((c) => <option key={c}>{c}</option>)}
              </select>
            </label>
            <label style={lab}>Uso
              <select value={ai.uso} onChange={(e) => setAi({ ...ai, uso: e.target.value as AdvisorProfile['uso'] })} style={inp}>
                <option value="urbano">Ciudad</option>
                <option value="mixto">Ciudad + ruta</option>
                <option value="ruta">Ruta</option>
                <option value="campo">Campo / pickup</option>
              </select>
            </label>
            <label style={lab}>Km/mes
              <input type="number" value={ai.kmMes} onChange={(e) => setAi({ ...ai, kmMes: +e.target.value })} style={inp} />
            </label>
            <label style={lab}>Presupuesto USD
              <select value={ai.budgetUsd} onChange={(e) => setAi({ ...ai, budgetUsd: +e.target.value })} style={inp}>
                <option value={22000}>Hasta 25.000</option>
                <option value={30000}>Hasta 32.000</option>
                <option value={37000}>Hasta 38.000</option>
                <option value={60000}>Hasta 60.000</option>
              </select>
            </label>
            <label style={lab}>Cargador en casa
              <select value={ai.cargador} onChange={(e) => setAi({ ...ai, cargador: e.target.value as AdvisorProfile['cargador'] })} style={inp}>
                <option value="si">Sí / puedo instalar</option>
                <option value="no">No, solo pública</option>
                <option value="garage">Garage compartido</option>
              </select>
            </label>
            <label style={lab}>Extra
              <input value={ai.extra} onChange={(e) => setAi({ ...ai, extra: e.target.value })} placeholder="Familia, viajes, pickup…" style={inp} />
            </label>
            <button onClick={runAI} disabled={aiLoading} className="btn-red" style={{ justifyContent: 'center' }}>
              {aiLoading ? 'Calculando…' : 'Recomendación por reglas'}
            </button>
          </div>
          <div style={{ padding: 36, background: 'rgba(0,0,0,.2)' }}>
            {!aiResult && !aiLoading && <p style={{ color: 'var(--text-3)' }}>Completá el perfil. El motor de reglas elige el modelo; a favor y en contra salen de la ficha.</p>}
            {aiLoading && <p>Calculando consumo y ficha…</p>}
            {aiResult && 'error' in aiResult && <p>No se pudo calcular. Reintentá.</p>}
            {aiResult && !('error' in aiResult) && (
              <div>
                <div style={{ fontSize: 12, color: 'var(--byd-red-2)', fontFamily: 'Geist Mono, monospace', marginBottom: 8 }}>REGLAS · {String(aiResult.engine ?? 'rules')}</div>
                <h3 style={{ fontSize: 26, marginBottom: 8 }}>BYD {String(aiResult.modelo)}</h3>
                <p style={{ color: 'var(--text-2)', marginBottom: 10 }}><strong>A favor.</strong> {String(aiResult.por_que)}</p>
                <p style={{ color: 'var(--text-2)', marginBottom: 10 }}><strong>En contra.</strong> {String(aiResult.contra)}</p>
                <p style={{ color: 'var(--text-2)', marginBottom: 16 }}>{String(aiResult.narrativa)}</p>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  <Link href={`/modelo/${aiResult.slug}`} className="btn-red">Ver ficha</Link>
                  <button onClick={talkOwner} className="btn-ghost">Hablar con un dueño</button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="page-wrap section">
        <div className="eyebrow">Tecnología de confianza</div>
        <h2 className="h2" style={{ marginBottom: 28 }}>Lo que está listo y lo que viene.</h2>
        <div className="model-grid">
          {[
            { t: 'RENAPER · Próximamente', p: 'La verificación de identidad está simulada. No prometemos activación biométrica hasta tener la integración.' },
            { t: 'Seguro · derivación', p: 'No emitimos pólizas. Derivamos a un productor asesor matriculado (Ley 22.400, SSN).' },
            { t: 'Batería · mecánico BYD', p: 'El informe de estado lo hace un mecánico autorizado. No hay umbrales técnicos conectados a este sitio.' },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 28 }}>
              <h3 style={{ fontSize: 20, marginBottom: 10 }}>{c.t}</h3>
              <p style={{ color: 'var(--text-2)', fontSize: 14 }}>{c.p}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="page-wrap section" id="referente">
        <div className="two-col card" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', overflow: 'hidden' }}>
          <div style={{ padding: 48, borderRight: '1px solid var(--border)' }}>
            <div className="eyebrow">Programa de referentes</div>
            <h2 className="h2">Tu BYD trabaja para vos.</h2>
            <p style={{ color: 'var(--text-2)', margin: '16px 0 24px' }}>Comisión por venta entregada + puntos canjeables. Alta en minutos. Validación de que sos dueño: decisión abierta; RENAPER marcado como Próximamente.</p>
            <blockquote style={{ borderLeft: '2px solid var(--byd-red)', paddingLeft: 16, color: 'var(--text-2)', fontStyle: 'italic' }}>
              “Recomiendo mi Song Pro porque me encanta. Que encima cobre por hacerlo cambia el mes.”
              <div style={{ fontStyle: 'normal', fontSize: 12, color: 'var(--text-3)', marginTop: 8, fontFamily: 'Geist Mono, monospace' }}>— Lucía F. · Mendoza · ejemplo ilustrativo (no es un caso auditado)</div>
            </blockquote>
          </div>
          <div style={{ padding: 48, display: 'grid', gap: 12 }}>
            <h3 style={{ fontSize: 24 }}>Activar mi panel</h3>
            <input placeholder="Nombre" value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} style={inp} />
            <input placeholder="Apellido" value={form.apellido} onChange={(e) => setForm({ ...form, apellido: e.target.value })} style={inp} />
            <input placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} style={inp} />
            <select value={form.modelo} onChange={(e) => setForm({ ...form, modelo: e.target.value })} style={inp}>
              {FEATURED.map((m) => <option key={m.slug}>{m.name}</option>)}
            </select>
            <button onClick={activate} className="btn-red" style={{ justifyContent: 'center' }}>Activar panel (demo) →</button>
            <p style={{ fontSize: 12, color: 'var(--text-3)' }}>El alta no implica aprobación de comisión. Hace falta acuerdo con la marca y marco impositivo (factura / monotributo).</p>
          </div>
        </div>
      </div>

      <div className="page-wrap section">
        <div className="eyebrow">Por qué BYD</div>
        <h2 className="h2" style={{ marginBottom: 28 }}>Datos que sí sostenemos.</h2>
        <div className="stats-row" style={{ margin: 0 }}>
          {[
            { n: 'Seal U', l: '8 años de garantía del sistema híbrido, confirmada para este modelo.' },
            { n: '1.000 km', l: 'Autonomía combinada publicada para el Song Pro DM-i (ficha comercial).' },
            { n: 'USD 500', l: 'Reserva online, definida en el diseño.' },
            { n: '318', l: 'Puntos de carga pública a junio 2026 (dato de comunidad, a revisar).' },
          ].map((w, i) => (
            <div key={w.n} style={{ padding: 28, borderRight: i < 3 ? '1px solid var(--border)' : 'none' }}>
              <div style={{ fontSize: 28, fontWeight: 700 }}>{w.n}</div>
              <p style={{ fontSize: 13, color: 'var(--text-2)', marginTop: 8 }}>{w.l}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="page-wrap">
        <div className="cta-grid card" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', marginTop: 48, overflow: 'hidden' }}>
          <div style={{ padding: 40, borderRight: '1px solid var(--border)' }}>
            <span className="eyebrow">Para dueños</span>
            <h3 style={{ fontSize: 28, margin: '8px 0 12px' }}>Convertí tu BYD en una segunda fuente de ingresos.</h3>
            <Link href="/dueno" className="btn-red">Ir al panel →</Link>
          </div>
          <div style={{ padding: 40 }}>
            <span className="eyebrow" style={{ color: '#9fc1ff' }}>Para compradores</span>
            <h3 style={{ fontSize: 28, margin: '8px 0 12px' }}>Comprá con la guía de quien ya lo maneja.</h3>
            <Link href="#modelos" className="btn-ghost">Ver modelos →</Link>
          </div>
        </div>
      </div>
      <SiteFooter />
    </div>
  )
}

function ModelCard({ m }: { m: CatalogModel }) {
  return (
    <Link href={`/modelo/${m.slug}`} className="card" style={{ overflow: 'hidden', textDecoration: 'none', display: 'flex', flexDirection: 'column' }}>
      <div style={{ aspectRatio: '4/3', position: 'relative', overflow: 'hidden' }}>
        <img src={m.img} alt={m.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <span style={{
          position: 'absolute', top: 12, left: 12,
          padding: '5px 9px', borderRadius: 999, background: 'rgba(10,10,12,0.78)',
          fontSize: 10, fontFamily: 'Geist Mono, monospace',
          color: m.tagClass === 'ev' ? '#5fe2a3' : '#6ea8ff',
        }}>{m.tag}</span>
      </div>
      <div style={{ padding: 22, display: 'flex', flexDirection: 'column', gap: 12, flex: 1 }}>
        <div>
          <div style={{ fontSize: 18, fontWeight: 600 }}>{m.name}</div>
          <div style={{ fontSize: 13, color: 'var(--text-3)' }}>{m.sub}</div>
        </div>
        <div style={{ fontSize: 22, fontWeight: 700 }}>
          <span style={{ fontSize: 12, color: 'var(--text-3)', fontWeight: 500 }}>USD </span>{formatUsd(m.priceUsd)}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, fontSize: 12, color: 'var(--text-2)' }}>
          {m.specs.map((s) => (
            <div key={s.l}>
              <div style={{ fontSize: 10, color: 'var(--text-3)', fontFamily: 'Geist Mono, monospace', textTransform: 'uppercase' }}>{s.l}</div>
              {s.v}
            </div>
          ))}
        </div>
        <div style={{ marginTop: 'auto', paddingTop: 14, borderTop: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
          <span style={{ color: 'var(--text-3)' }}>Comisión referente</span>
          <span style={{ color: 'var(--byd-red-2)', fontFamily: 'Geist Mono, monospace' }}>USD {formatUsd(m.commissionUsd)} · +{m.points.toLocaleString('es-AR')} pts</span>
        </div>
      </div>
    </Link>
  )
}

const lab: React.CSSProperties = { fontSize: 11, fontFamily: 'Geist Mono, monospace', color: 'var(--text-3)', textTransform: 'uppercase', display: 'grid', gap: 6 }
const inp: React.CSSProperties = { width: '100%', padding: '11px 14px', background: 'rgba(0,0,0,.35)', border: '1px solid var(--border)', borderRadius: 10, fontFamily: 'Sora, sans-serif', fontSize: 14, color: 'var(--text)', outline: 'none' }
