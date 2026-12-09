export type Powertrain = 'BEV' | 'PHEV' | 'REEV' | 'ICE'
export type ProgramStatus = 'active' | 'off' | 'pending'

export interface ModelVersion {
  code: 'GL' | 'GS'
  priceUsd: number
}

export interface CatalogModel {
  slug: string
  brand: string
  name: string
  shortName: string
  sub: string
  tag: string
  tagClass: 'ev' | 'phev' | 'soon' | 'ice'
  powertrain: Powertrain
  priceUsd: number
  priceNote?: string
  img: string
  gallery: string[]
  specs: { l: string; v: string }[]
  commissionUsd: number
  points: number
  program: ProgramStatus
  featured: boolean
  versions: ModelVersion[]
  reserveUsd: number
  warranty?: string
}

export const IMG = {
  hero: '/cars/hero.jpg',
  dolphin: '/cars/dolphin-mini.jpg',
  yuan: '/cars/yuan-pro.webp',
  song: '/cars/song-pro.webp',
  atto: '/cars/atto-2.jpg',
  shark: '/cars/shark.jpg',
  seal: '/cars/seal-5.jpg',
} as const

/** Comisión fija ~3% por modelo (la web real). El % por nivel del diseño queda pendiente. */
export const CATALOG: CatalogModel[] = [
  {
    slug: 'dolphin-mini',
    brand: 'BYD',
    name: 'BYD Dolphin Mini',
    shortName: 'Dolphin Mini',
    sub: 'Hatchback urbano 100% eléctrico',
    tag: '100% ELÉCTRICO',
    tagClass: 'ev',
    powertrain: 'BEV',
    priceUsd: 22990,
    img: IMG.dolphin,
    gallery: [IMG.dolphin],
    specs: [
      { l: 'Autonomía', v: '280 / 380 km' },
      { l: 'Potencia', v: '65 kW · 87 CV' },
      { l: 'Segmento', v: 'Hatchback' },
      { l: 'Carga DC', v: '65 kW rápida' },
    ],
    commissionUsd: 690,
    points: 1100,
    program: 'active',
    featured: true,
    versions: [
      { code: 'GL', priceUsd: 22990 },
      { code: 'GS', priceUsd: 23990 },
    ],
    reserveUsd: 500,
    warranty: 'Consultá la ficha oficial de BYD Argentina por modelo.',
  },
  {
    slug: 'yuan-pro',
    brand: 'BYD',
    name: 'BYD Yuan Pro',
    shortName: 'Yuan Pro',
    sub: 'SUV compacto 100% eléctrico',
    tag: '100% ELÉCTRICO',
    tagClass: 'ev',
    powertrain: 'BEV',
    priceUsd: 29990,
    img: IMG.yuan,
    gallery: [IMG.yuan],
    specs: [
      { l: 'Autonomía', v: '380 km NEDC' },
      { l: 'Potencia', v: '70 kW · 95 CV' },
      { l: 'Segmento', v: 'SUV compacto' },
      { l: 'Baúl', v: '1.210 L' },
    ],
    commissionUsd: 900,
    points: 1500,
    program: 'active',
    featured: true,
    versions: [
      { code: 'GL', priceUsd: 29990 },
      { code: 'GS', priceUsd: 30990 },
    ],
    reserveUsd: 500,
  },
  {
    slug: 'atto-2',
    brand: 'BYD',
    name: 'BYD Atto 2 DM-i',
    shortName: 'Atto 2 DM-i',
    sub: 'SUV compacto PHEV',
    tag: 'HÍBRIDO ENCHUFABLE',
    tagClass: 'phev',
    powertrain: 'PHEV',
    priceUsd: 31990,
    priceNote: 'Precio de lista a confirmar (otra fuente: USD 31.900).',
    img: IMG.atto,
    gallery: [IMG.atto],
    specs: [
      { l: 'Autonomía', v: 'Hasta 1.000 km comb.' },
      { l: 'Potencia', v: 'Sistema DM-i' },
      { l: 'Segmento', v: 'SUV compacto' },
      { l: 'Reserva', v: 'USD 500' },
    ],
    commissionUsd: 960,
    points: 1600,
    program: 'active',
    featured: true,
    versions: [
      { code: 'GL', priceUsd: 31990 },
      { code: 'GS', priceUsd: 33190 },
    ],
    reserveUsd: 500,
  },
  {
    slug: 'song-pro',
    brand: 'BYD',
    name: 'BYD Song Pro DM-i',
    shortName: 'Song Pro DM-i',
    sub: 'SUV PHEV con 1.000 km de autonomía',
    tag: 'HÍBRIDO ENCHUFABLE',
    tagClass: 'phev',
    powertrain: 'PHEV',
    priceUsd: 34990,
    img: IMG.song,
    gallery: [IMG.song],
    specs: [
      { l: 'Autonomía', v: '1.000 km combinada' },
      { l: 'Potencia', v: '160 kW sistema*' },
      { l: 'Segmento', v: 'SUV familiar' },
      { l: 'Baúl', v: '574 L*' },
    ],
    commissionUsd: 1050,
    points: 1800,
    program: 'active',
    featured: true,
    versions: [
      { code: 'GL', priceUsd: 34990 },
      { code: 'GS', priceUsd: 36990 },
    ],
    reserveUsd: 500,
  },
  {
    slug: 'shark',
    brand: 'BYD',
    name: 'BYD Shark',
    shortName: 'Shark',
    sub: 'Pickup mediana PHEV — reservas abiertas',
    tag: 'PICKUP PHEV',
    tagClass: 'phev',
    powertrain: 'PHEV',
    priceUsd: 59990,
    img: IMG.shark,
    gallery: [IMG.shark],
    specs: [
      { l: 'Autonomía', v: '800 km combinada' },
      { l: 'Potencia', v: '321 kW · 4×4' },
      { l: 'Segmento', v: 'Pickup mediana' },
      { l: 'Carga', v: '1.200 kg' },
    ],
    commissionUsd: 1800,
    points: 3000,
    program: 'active',
    featured: true,
    versions: [
      { code: 'GL', priceUsd: 59990 },
      { code: 'GS', priceUsd: 59990 },
    ],
    reserveUsd: 500,
  },
  {
    slug: 'seal-5',
    brand: 'BYD',
    name: 'BYD Seal 5 DM-i',
    shortName: 'Seal 5 DM-i',
    sub: 'Sedán PHEV',
    tag: 'HÍBRIDO ENCHUFABLE',
    tagClass: 'phev',
    powertrain: 'PHEV',
    priceUsd: 31990,
    priceNote: 'Lanzamiento 3/9/2026. El beneficio de USD 1.000 era solo de septiembre.',
    img: IMG.seal,
    gallery: [IMG.seal, IMG.hero],
    specs: [
      { l: 'Carrocería', v: 'Sedán PHEV' },
      { l: 'Reserva', v: 'USD 500' },
      { l: 'Segmento', v: 'Sedán' },
      { l: 'Programa', v: 'Activo' },
    ],
    commissionUsd: 960,
    points: 1600,
    program: 'active',
    featured: false,
    versions: [
      { code: 'GL', priceUsd: 31990 },
      { code: 'GS', priceUsd: 31990 },
    ],
    reserveUsd: 500,
  },
  {
    slug: 'seal-u',
    brand: 'BYD',
    name: 'BYD Seal U DM-i',
    shortName: 'Seal U DM-i',
    sub: 'SUV PHEV, versión GS',
    tag: 'HÍBRIDO ENCHUFABLE',
    tagClass: 'phev',
    powertrain: 'PHEV',
    priceUsd: 47990,
    img: IMG.hero,
    gallery: [IMG.hero, IMG.seal],
    specs: [
      { l: 'Carrocería', v: 'SUV PHEV GS' },
      { l: 'Precio', v: 'USD 47.990' },
      { l: 'Garantía híbrido', v: '8 años (confirmada para Seal U)' },
      { l: 'Reserva', v: 'USD 500' },
    ],
    commissionUsd: 1440,
    points: 2200,
    program: 'active',
    featured: false,
    versions: [{ code: 'GS', priceUsd: 47990 }],
    reserveUsd: 500,
    warranty: '8 años para el sistema híbrido (confirmada para Seal U). Resto: ficha oficial.',
  },
  {
    slug: 'geely-ex5',
    brand: 'Geely',
    name: 'Geely EX5',
    shortName: 'EX5',
    sub: 'SUV 100% eléctrico',
    tag: 'PROGRAMA APAGADO',
    tagClass: 'soon',
    powertrain: 'BEV',
    priceUsd: 34200,
    priceNote: 'Otra fuente: USD 34.800. Autonomía ficha 430 km vs. hasta 470 km en prensa.',
    img: IMG.yuan,
    gallery: [IMG.yuan],
    specs: [
      { l: 'Autonomía', v: '430 km (ficha)' },
      { l: 'Tipo', v: 'Eléctrico' },
      { l: 'Programa', v: 'Apagado hasta acuerdo' },
      { l: 'Reserva', v: '—' },
    ],
    commissionUsd: 0,
    points: 0,
    program: 'off',
    featured: false,
    versions: [{ code: 'GL', priceUsd: 34200 }],
    reserveUsd: 0,
  },
  {
    slug: 'geely-icon',
    brand: 'Geely',
    name: 'Geely Icon',
    shortName: 'Icon',
    sub: 'SUV nafta 1.5 turbo — no encaja en el argumento EV',
    tag: 'NAFTA · EN REVISIÓN',
    tagClass: 'ice',
    powertrain: 'ICE',
    priceUsd: 30800,
    img: IMG.yuan,
    gallery: [IMG.yuan],
    specs: [
      { l: 'Motor', v: '1.5 turbo nafta' },
      { l: 'Programa', v: 'Apagado' },
      { l: 'Decisión', v: 'Pendiente si se queda' },
      { l: 'Reserva', v: '—' },
    ],
    commissionUsd: 0,
    points: 0,
    program: 'off',
    featured: false,
    versions: [{ code: 'GL', priceUsd: 30800 }],
    reserveUsd: 0,
  },
  {
    slug: 'leapmotor-b10',
    brand: 'Leapmotor',
    name: 'Leapmotor B10',
    shortName: 'B10',
    sub: 'SUV REEV',
    tag: 'PROGRAMA APAGADO',
    tagClass: 'soon',
    powertrain: 'REEV',
    priceUsd: 31990,
    img: IMG.atto,
    gallery: [IMG.atto],
    specs: [
      { l: 'Tipo', v: 'SUV REEV' },
      { l: 'Programa', v: 'Apagado (Stellantis)' },
      { l: 'Precio', v: 'USD 31.990' },
      { l: 'Reserva', v: '—' },
    ],
    commissionUsd: 0,
    points: 0,
    program: 'off',
    featured: false,
    versions: [{ code: 'GL', priceUsd: 31990 }],
    reserveUsd: 0,
  },
  {
    slug: 'leapmotor-c10',
    brand: 'Leapmotor',
    name: 'Leapmotor C10',
    shortName: 'C10',
    sub: 'SUV REEV',
    tag: 'PROGRAMA APAGADO',
    tagClass: 'soon',
    powertrain: 'REEV',
    priceUsd: 35500,
    img: IMG.song,
    gallery: [IMG.song],
    specs: [
      { l: 'Tipo', v: 'SUV REEV' },
      { l: 'Programa', v: 'Apagado (Stellantis)' },
      { l: 'Precio', v: 'USD 35.500' },
      { l: 'Reserva', v: '—' },
    ],
    commissionUsd: 0,
    points: 0,
    program: 'off',
    featured: false,
    versions: [{ code: 'GL', priceUsd: 35500 }],
    reserveUsd: 0,
  },
]

export const FEATURED = CATALOG.filter((m) => m.featured && m.program === 'active')

export function getModel(slug: string) {
  return CATALOG.find((m) => m.slug === slug)
}

export function formatUsd(n: number) {
  return n.toLocaleString('es-AR')
}

export const LEVELS = [
  { id: 'bronce', label: 'Bronce', sales: '1–2 ventas', pct: '1%' },
  { id: 'plata', label: 'Plata', sales: '3–5 ventas', pct: '1,5%' },
  { id: 'oro', label: 'Oro', sales: '6+ ventas', pct: '2%' },
  { id: 'platino', label: 'Platino', sales: 'Migración DB', pct: 'pendiente en el diseño' },
] as const

export const REWARDS = [
  { name: 'Service oficial de 10.000 km', points: 1500 },
  { name: 'Accesorios oficiales', points: 2500 },
  { name: 'Bonificación en el seguro de tu BYD', points: 4000 },
  { name: 'Service completo y revisión de batería', points: 7000 },
  { name: 'Crédito para tu próximo BYD', points: 12000 },
] as const

/** Estimación ilustrativa de la calculadora (propuesta, 55% de cierre). */
export const CALC_CLOSE_RATE = 0.55
