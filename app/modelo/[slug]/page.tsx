'use client'
import { use, useState } from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import toast from 'react-hot-toast'
import SiteFooter from '@/components/SiteFooter'
import { getModel, formatUsd } from '@/lib/catalog'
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
  const [shot, setShot] = useState(0)
  const gallery = model?.gallery ?? []
  const version = model?.versions.find((v) => v.code === ver) ?? model?.versions[0]
  const owner = DEMO_REFERRERS.find((r) => r.code === code) ?? DEMO_REFERRERS[1]
  const cuota = Math.round((version?.priceUsd ?? 0) / 36)
  const fuelSave = model?.powertrain === 'BEV' ? 180 : 90

  if (!model || !version) {
    notFound()
  }

  const reserve = async () => {
    await fetch('/api/lead', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        modelSlug: model.slug,
        referrerCode: owner.code,
        city: owner.city,
        summary: `Reserva ${model.name} ${ver} ${pay}`,
      }),
    })
    toast.success(`Reserva demo USD ${model.reserveUsd}. En producción se cobra y pasa a concesionaria.`)
  }

  return (
    <div>
      <div className="page-wrap section" style={{ paddingTop: 40 }}>
        <p style={{ fontSize: 12, color: 'var(--text-3)', marginBottom: 16 }}>
          <Link href="/">Inicio</Link> / {model.brand} / {model.shortName}
        </p>
        <div className="two-col" style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: 24 }}>
          <div>
            <div className="card" style={{ overflow: 'hidden' }}>
              <img src={gallery[shot]} alt={model.name} style={{ width: '100%', aspectRatio: '16/10', objectFit: 'cover' }} />
            </div>
            <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
              {gallery.map((g, i) => (
                <button key={g + i} onClick={() => setShot(i)} style={{ border: i === shot ? '1px solid #fff' : '1px solid var(--border)', borderRadius: 8, overflow: 'hidden', padding: 0 }}>
                  <img src={g} alt="" style={{ width: 88, height: 56, objectFit: 'cover' }} />
                </button>
              ))}
            </div>
          </div>
          <div className="card" style={{ padding: 28 }}>
            <span style={{ fontSize: 11, color: model.program === 'active' ? '#5fe2a3' : 'var(--gold)', fontFamily: 'Geist Mono, monospace' }}>
              {model.program === 'active' ? 'PROGRAMA ACTIVO' : 'PROGRAMA APAGADO'}
            </span>
            <h1 style={{ fontSize: 32, letterSpacing: '-0.03em', margin: '8px 0' }}>{model.name}</h1>
            <p style={{ color: 'var(--text-2)', marginBottom: 16 }}>{model.sub}</p>
            {model.priceNote && <p style={{ fontSize: 12, color: 'var(--warn)', marginBottom: 12 }}>{model.priceNote}</p>}
            <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
              {model.versions.map((v) => (
                <button key={v.code} onClick={() => setVer(v.code)} className={ver === v.code ? 'btn-red' : 'btn-ghost'}>{v.code}</button>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
              <button onClick={() => setPay('contado')} className={pay === 'contado' ? 'btn-red' : 'btn-ghost'}>Contado</button>
              <button onClick={() => setPay('financiado')} className={pay === 'financiado' ? 'btn-red' : 'btn-ghost'}>Financiado</button>
            </div>
            <div style={{ fontSize: 36, fontWeight: 700 }}>
              USD {formatUsd(version.priceUsd)}
            </div>
            {pay === 'financiado' && (
              <p style={{ color: 'var(--text-2)', marginTop: 8 }}>
                Cuota ilustrativa USD {formatUsd(cuota)} × 36. Ahorro mensual de combustible estimado ~USD {fuelSave}.
                No es una pre-aprobación (Ualá / Mercado Crédito: idea).
              </p>
            )}
            <div style={{ marginTop: 20, padding: 16, background: 'rgba(255,255,255,0.03)', borderRadius: 12, border: '1px solid var(--border)' }}>
              <div style={{ fontSize: 12, color: 'var(--text-3)' }}>Referente asignado</div>
              <div style={{ fontWeight: 600 }}>{owner.name} · {owner.city}</div>
              <div style={{ fontFamily: 'Geist Mono, monospace', fontSize: 12, color: 'var(--byd-red-2)' }}>{owner.code}{owner.example ? ' · ejemplo' : ''}</div>
            </div>
            <button onClick={reserve} className="btn-red" style={{ marginTop: 18, width: '100%', justifyContent: 'center' }}>
              Reservar USD {model.reserveUsd || 500}
            </button>
            <Link href="/#asesor" className="btn-ghost" style={{ marginTop: 10, width: '100%', justifyContent: 'center' }}>Asesor IA</Link>
          </div>
        </div>

        <div className="two-col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginTop: 28 }}>
          <div className="card" style={{ padding: 28 }}>
            <h2 style={{ marginBottom: 12 }}>Ficha</h2>
            {model.specs.map((s) => (
              <div key={s.l} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
                <span style={{ color: 'var(--text-3)' }}>{s.l}</span><span>{s.v}</span>
              </div>
            ))}
            <p style={{ fontSize: 13, color: 'var(--text-3)', marginTop: 16 }}>{specs?.sourceNote}</p>
            <p style={{ fontSize: 13, color: 'var(--text-2)', marginTop: 8 }}>{model.warranty || specs?.warrantyNote}</p>
          </div>
          <div className="card" style={{ padding: 28 }}>
            <h2 style={{ marginBottom: 12 }}>A favor / en contra</h2>
            <p style={{ color: 'var(--text-2)' }}><strong>A favor.</strong> {specs?.pros.join(' ')}</p>
            <p style={{ color: 'var(--text-2)', marginTop: 10 }}><strong>En contra.</strong> {specs?.cons.join(' ')}</p>
            <p style={{ marginTop: 16, fontSize: 13, color: 'var(--text-3)' }}>
              Comisión referente: USD {formatUsd(model.commissionUsd)} · +{model.points.toLocaleString('es-AR')} pts (monto fijo por modelo).
            </p>
          </div>
        </div>
      </div>
      <SiteFooter />
    </div>
  )
}
