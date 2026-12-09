import { CATALOG, type CatalogModel } from './catalog'
import { SPECS } from './specs'

export interface AdvisorProfile {
  ciudad: string
  uso: 'urbano' | 'mixto' | 'ruta' | 'campo'
  kmIda: number
  kmMes: number
  budgetUsd: number
  cargador: 'si' | 'no' | 'garage'
  extra: string
}

export interface AdvisorVerdict {
  slug: string
  modelo: string
  por_que: string
  contra: string
  alternativas: { modelo: string; slug: string; por_que: string }[]
  ahorro_anual_ars: number
  ahorro_anual_usd: number
  años_recupero: number | null
  costo_anual_ev_ars: number
  costo_anual_nafta_ars: number
  narrativa: string
  cierre: string
  engine: 'rules'
}

const NAFTA_L100 = 10
const NAFTA_ARS_L = 1500
const KWH_ARS = 180
const USD_ARS = 1200

export function emptyProfile(): AdvisorProfile {
  return {
    ciudad: 'CABA',
    uso: 'urbano',
    kmIda: 20,
    kmMes: 1500,
    budgetUsd: 30000,
    cargador: 'si',
    extra: '',
  }
}

export function extractProfileFromText(text: string, seed: AdvisorProfile): AdvisorProfile {
  const t = text.toLowerCase()
  const next = { ...seed }
  if (/córdoba|cordoba/.test(t)) next.ciudad = 'Córdoba'
  if (/rosario/.test(t)) next.ciudad = 'Rosario'
  if (/mendoza/.test(t)) next.ciudad = 'Mendoza'
  if (/campo|pickup|shark|trabajo pesado/.test(t)) next.uso = 'campo'
  else if (/ruta|viaje|mar del plata|bariloche/.test(t)) next.uso = 'ruta'
  else if (/mixto|ciudad y ruta/.test(t)) next.uso = 'mixto'
  else if (/ciudad|urbano|tráfico|trafico/.test(t)) next.uso = 'urbano'
  if (/sin cargador|no tengo cargador|solo pública|solo publica/.test(t)) next.cargador = 'no'
  if (/garage compartido/.test(t)) next.cargador = 'garage'
  if (/familia|3 fila|baúl|baul grande/.test(t) && next.uso === 'urbano') next.uso = 'mixto'
  const budget = t.match(/usd\s*(\d{2}\.?\d{3})/) || t.match(/(\d{2}\.?\d{3})\s*d[oó]lares/)
  if (budget) next.budgetUsd = Number(budget[1].replace('.', ''))
  return next
}

function yearlyEnergy(model: CatalogModel, kmYear: number) {
  const spec = SPECS[model.slug]
  const c = spec?.consumption
  if (model.powertrain === 'BEV') {
    return Math.round((kmYear / 100) * (c?.kwh100 ?? 15) * KWH_ARS)
  }
  return Math.round((kmYear / 100) * (c?.l100 ?? 5) * NAFTA_ARS_L)
}

function yearlyService(model: CatalogModel, kmYear: number) {
  const spec = SPECS[model.slug]
  if (!spec) return 200000
  return Math.round((kmYear / spec.service.km) * spec.service.ars)
}

function score(model: CatalogModel, p: AdvisorProfile) {
  let s = 0
  if (model.program !== 'active' || model.brand !== 'BYD') return -999
  if (model.priceUsd > p.budgetUsd + 4000) s -= 40
  else s += 10
  if (p.uso === 'urbano' && model.powertrain === 'BEV') s += 25
  if (p.uso === 'urbano' && model.slug === 'dolphin-mini') s += 8
  if ((p.uso === 'ruta' || p.uso === 'mixto') && model.powertrain === 'PHEV') s += 22
  if (p.uso === 'campo' && model.slug === 'shark') s += 40
  if (p.cargador === 'no' && model.powertrain === 'PHEV') s += 18
  if (p.cargador === 'no' && model.powertrain === 'BEV') s -= 12
  if (p.cargador === 'si' && model.powertrain === 'BEV') s += 10
  if (/familia|chicos|asientos/.test(p.extra.toLowerCase()) && model.slug === 'song-pro') s += 12
  if (/pickup|carga|campo/.test(p.extra.toLowerCase()) && model.slug === 'shark') s += 20
  if (p.kmMes > 2500 && model.powertrain === 'PHEV') s += 8
  if (p.kmMes < 800 && model.slug === 'dolphin-mini') s += 6
  return s
}

export function recommend(profile: AdvisorProfile): AdvisorVerdict {
  const kmYear = Math.max(profile.kmMes, 1) * 12
  const ranked = CATALOG
    .filter((m) => m.program === 'active' && m.brand === 'BYD')
    .map((m) => ({ m, s: score(m, profile) }))
    .sort((a, b) => b.s - a.s)

  const top = ranked[0].m
  const spec = SPECS[top.slug]
  const energy = yearlyEnergy(top, kmYear)
  const svc = yearlyService(top, kmYear)
  const evYear = energy + svc
  const naftaYear = Math.round((kmYear / 100) * NAFTA_L100 * NAFTA_ARS_L)
  const save = Math.max(0, naftaYear - evYear)
  const saveUsd = Math.round(save / USD_ARS)
  const deltaPrice = Math.max(0, top.priceUsd - 18000)
  const years = saveUsd > 0 ? Math.round((deltaPrice / saveUsd) * 10) / 10 : null

  const alts = ranked.slice(1, 3).map(({ m }) => ({
    modelo: m.shortName,
    slug: m.slug,
    por_que: SPECS[m.slug]?.pros[0] ?? m.sub,
  }))

  return {
    slug: top.slug,
    modelo: top.shortName,
    por_que: spec?.pros.join(' ') || top.sub,
    contra: spec?.cons.join(' ') || '',
    alternativas: alts,
    ahorro_anual_ars: save,
    ahorro_anual_usd: saveUsd,
    años_recupero: years,
    costo_anual_ev_ars: evYear,
    costo_anual_nafta_ars: naftaYear,
    narrativa: `Con ${profile.kmMes.toLocaleString('es-AR')} km/mes en ${profile.ciudad}, el motor de reglas elige ${top.name}. Uso ${profile.uso}, cargador: ${profile.cargador}. La IA, si está configurada, solo explica este veredicto.`,
    cierre: 'El retiro es en concesionaria oficial, con garantía de la marca. Hablá con un dueño antes de reservar.',
    engine: 'rules',
  }
}

export function explainPrompt(profile: AdvisorProfile, verdict: AdvisorVerdict) {
  return `Sos el asesor de BYD Drivers Argentina. NO cambies el modelo recomendado.
Modelo fijado por reglas: ${verdict.modelo} (${verdict.slug}).
A favor: ${verdict.por_que}
En contra: ${verdict.contra}
Perfil: ciudad=${profile.ciudad} uso=${profile.uso} km/mes=${profile.kmMes} budget=USD ${profile.budgetUsd} cargador=${profile.cargador} extra=${profile.extra}
Escribí 3 oraciones en español rioplatense que expliquen por qué conviene y un contra honesto. Sin inventar garantías, métricas ni comisiones.`
}
