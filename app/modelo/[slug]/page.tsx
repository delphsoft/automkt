'use client'
import { use, useState } from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import toast from 'react-hot-toast'
import SiteFooter from '@/components/SiteFooter'
import { FEATURED, getModel, formatUsd } from '@/lib/catalog'
import { getSpecs } from '@/lib/specs'
import { DEMO_REFERRERS } from '@/lib/demo'
import { useReferralStore } from '@/store/referral'

export default function ModeloPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params)
  const model = getModel(slug)
  const specs = getSpecs(slug)
  const { code } = useReferralStore()
  const [ver, setVer] = useState(model?.versions[0]?.code ?? 'GL')
  const [pay, setPay] = useState<'contado' | 'financiado'>('contado')
  const version = model?.versions.find((v) => v.code === ver) ?? model?.versions[0]
  const owner = DEMO_REFERRERS.find((r) => r.code === code) ?? DEMO_REFERRERS[1]
  const cuota = Math.round((version?.priceUsd ?? 0) / 36)

  if (!model || !version) notFound()

  const reserve = async () => {
    await fetch('/api/lead', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ modelSlug: model.slug, referrerCode: owner.code, summary: `Reserva ${model.name} ${ver} ${pay}` }),
    })
    toast.success(`Reserva demo USD ${model.reserveUsd || 500}`)
  }

  return (
    <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 56 }}>
      <main style={{ maxWidth: 1280, width: '100%', margin: '0 auto', display: 'flex', flexWrap: 'wrap', gap: 40 }}>
        <section style={{ flex: '1.3 1 560px', display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ position: 'relative', aspectRatio: '4 / 3', borderRadius: 28, background: '#F1F3FB', overflow: 'hidden' }}>
            <img src={model.img} alt={model.name} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <div style={{ display: 'flex', gap: 12 }}>
            {FEATURED.map((m) => (
              <Link key={m.slug} href={`/modelo/${m.slug}`} style={{ flex: 1, aspectRatio: '4 / 3', borderRadius: 16, overflow: 'hidden', background: '#F1F3FB', outline: m.slug === model.slug ? '2px solid #0B1020' : undefined, outlineOffset: -2 }}>
                <img src={m.img} alt={m.shortName} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </Link>
            ))}
          </div>
        </section>

        <section style={{ flex: '1 1 420px', display: 'flex', flexDirection: 'column', gap: 28 }}>
          <div>
            <span style={{ border: '1px solid #E3E6F0', borderRadius: 999, padding: '6px 14px', fontSize: 13 }}>{model.tag}</span>
            <h1 style={{ margin: '12px 0 8px', fontSize: 'clamp(36px, 5vw, 56px)', lineHeight: 1.04, fontWeight: 600, letterSpacing: '-0.035em' }}>
              {model.shortName.split(' ')[0] === 'Song' ? <>Song Pro <em style={{ fontWeight: 400 }}>DM-i</em></> : model.shortName}
            </h1>
            <p style={{ margin: 0, fontSize: 16, color: '#5B6277' }}>{model.sub}. {model.warranty || specs?.warrantyNote}</p>
            {model.priceNote && <p style={{ fontSize: 13, color: '#9A6B00', marginTop: 8 }}>{model.priceNote}</p>}
          </div>

          <div>
            <span style={{ fontSize: 13, color: '#5B6277' }}>Versión</span>
            <div style={{ display: 'flex', gap: 12, marginTop: 10 }}>
              {model.versions.map((v) => (
                <button key={v.code} onClick={() => setVer(v.code)} style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 4, alignItems: 'flex-start', padding: '16px 18px', minHeight: 76, borderRadius: 16, border: ver === v.code ? '2px solid #0B1020' : '1px solid #E3E6F0', background: ver === v.code ? '#fff' : '#F7F8FC', textAlign: 'left' }}>
                  <span style={{ fontSize: 20, fontWeight: 600 }}>{v.code}</span>
                  <span style={{ fontSize: 13, color: '#5B6277' }}>USD {formatUsd(v.priceUsd)}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <div style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
              <button onClick={() => setPay('contado')} style={pill(pay === 'contado')}>Contado</button>
              <button onClick={() => setPay('financiado')} style={pill(pay === 'financiado')}>Financiado</button>
            </div>
            <div style={{ border: '1px solid #E3E6F0', borderRadius: 20, padding: '8px 20px' }}>
              {pay === 'contado' ? (
                <>
                  <Row label="Precio de lista" value={`USD ${formatUsd(version.priceUsd)}`} big />
                  <Row label="Reserva online" value="USD 500" />
                </>
              ) : (
                <>
                  <Row label="Cuota estimada" value={`USD ${formatUsd(cuota)}/mes`} big />
                  <Row label="Plazo" value="36 meses (ilustrativo)" />
                  <Row label="Pre-aprobación" value="Ualá · Mercado Crédito (idea)" />
                </>
              )}
              <Row label="Ahorro estimado en combustible" value="según km y ficha" />
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            <button onClick={reserve} className="btn-red" style={{ height: 52, padding: '0 28px' }}>Reservar con USD 500</button>
            <Link href="/#asesor" className="btn-ghost" style={{ height: 52 }}>Hablar con un dueño</Link>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 14, background: '#F1F3FB', borderRadius: 20, padding: '16px 20px' }}>
            <span style={{ width: 44, height: 44, borderRadius: '50%', background: '#0B1020', color: '#fff', display: 'grid', placeItems: 'center', fontWeight: 600 }}>{owner.name[0]}</span>
            <div style={{ fontSize: 14 }}>
              <strong>{owner.name}</strong>
              <div style={{ color: '#5B6277' }}>Maneja un {model.shortName} · {owner.city} · código {owner.code}{owner.example ? ' · ejemplo' : ''}</div>
            </div>
          </div>
        </section>
      </main>

      <section style={{ maxWidth: 1280, width: '100%', margin: '0 auto', display: 'flex', flexWrap: 'wrap', gap: 16 }}>
        {model.specs.slice(0, 4).map((s) => (
          <div key={s.l} style={{ flex: '1 1 220px', background: '#F1F3FB', borderRadius: 24, padding: 28 }}>
            <div style={{ fontSize: 32, fontWeight: 600, letterSpacing: '-0.03em' }}>{s.v}</div>
            <div style={{ fontSize: 14, color: '#5B6277' }}>{s.l}</div>
          </div>
        ))}
      </section>
      <p style={{ maxWidth: 1280, margin: '0 auto', fontSize: 13, color: '#5B6277' }}>{specs?.sourceNote}</p>
      <SiteFooter />
    </div>
  )
}

function Row({ label, value, big }: { label: string; value: string; big?: boolean }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', padding: '14px 0', borderTop: '1px solid #E3E6F0', fontSize: 14 }}>
      <span style={{ color: '#5B6277' }}>{label}</span>
      <span style={{ fontWeight: 600, fontSize: big ? 28 : 14, letterSpacing: big ? '-0.02em' : undefined }}>{value}</span>
    </div>
  )
}

function pill(on: boolean): React.CSSProperties {
  return {
    height: 44, padding: '0 22px', borderRadius: 999, fontSize: 14, fontWeight: 600,
    border: on ? 0 : '1px solid #E3E6F0',
    background: on ? '#0B1020' : '#fff',
    color: on ? '#fff' : '#0B1020',
  }
}
