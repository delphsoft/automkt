export interface SpecSheet {
  slug: string
  headline: string
  battery?: string
  electricRangeKm?: string
  combinedRangeKm?: string
  power?: string
  trunkL?: string
  charge?: string
  consumption?: { kwh100?: number; l100?: number }
  service: { ars: number; km: number }
  warrantyNote: string
  sourceNote: string
  pros: string[]
  cons: string[]
}

export const SPECS: Record<string, SpecSheet> = {
  'dolphin-mini': {
    slug: 'dolphin-mini',
    headline: 'El urbano más accesible de la gama electrificada.',
    battery: 'Blade Battery',
    electricRangeKm: '280 / 380',
    power: '65 kW · 87 CV',
    charge: 'DC 65 kW',
    consumption: { kwh100: 13.5 },
    service: { ars: 130000, km: 20000 },
    warrantyNote: 'Consultá la ficha oficial. No publicamos 6/8 años como estándar de toda la gama.',
    sourceNote: 'Precio de lista del canvas: USD 22.990 (GL). Pendiente de verificación contra lista vigente.',
    pros: ['Menor ticket de entrada', 'Ideal ciudad y garage chico', 'Costo de energía bajo si cargás en casa'],
    cons: ['Autonomía justa para ruta larga', 'Familia o baúl grande se quedan cortos'],
  },
  'yuan-pro': {
    slug: 'yuan-pro',
    headline: 'SUV compacto eléctrico para uso diario.',
    battery: 'Blade Battery',
    electricRangeKm: '380 NEDC',
    power: '70 kW · 95 CV',
    trunkL: '1.210 L',
    consumption: { kwh100: 15.2 },
    service: { ars: 150000, km: 20000 },
    warrantyNote: 'Consultá la ficha oficial por versión.',
    sourceNote: 'Precio canvas USD 29.990. Pendiente de verificación.',
    pros: ['Altura de SUV', 'Baúl generoso', 'Cero nafta si recargás'],
    cons: ['Sin motor de combustión para viajes muy largos', 'Dependés de red de carga o wallbox'],
  },
  'atto-2': {
    slug: 'atto-2',
    headline: 'SUV compacto PHEV: ciudad en eléctrico, ruta con tanque.',
    combinedRangeKm: 'Hasta 1.000 km',
    power: 'Sistema DM-i',
    consumption: { l100: 4.8, kwh100: 16 },
    service: { ars: 260000, km: 12000 },
    warrantyNote: 'Consultá la ficha oficial. Precio USD 31.990 a confirmar.',
    sourceNote: 'Precio y puntos del diseño. Otra fuente lista USD 31.900.',
    pros: ['PHEV compacto', 'Menos ansiedad de carga en ruta', 'Ticket por debajo del Song Pro'],
    cons: ['Ficha técnica todavía incompleta en este sitio', 'Precio no cerrado'],
  },
  'song-pro': {
    slug: 'song-pro',
    headline: 'SUV familiar PHEV con autonomía combinada larga.',
    combinedRangeKm: '1.000 km',
    power: '160 kW sistema (a verificar contra ficha)',
    trunkL: '574 L (a verificar contra ficha)',
    consumption: { l100: 4.5 },
    service: { ars: 290000, km: 12000 },
    warrantyNote: 'Consultá la ficha oficial. No asumimos 6 años / 8 años para todos los modelos.',
    sourceNote: 'Potencia 160 kW y baúl 574 L salen del canvas y no están verificados.',
    pros: ['Familia y viajes', 'PHEV: eléctrico en ciudad', 'Gama media de comisión para el referente'],
    cons: ['Más caro que Atto 2 y Yuan Pro', 'Specs de potencia y baúl pendientes de ficha'],
  },
  shark: {
    slug: 'shark',
    headline: 'Pickup PHEV 4×4 para trabajo y ruta.',
    combinedRangeKm: '800 km',
    power: '321 kW · 4×4',
    consumption: { l100: 7.5 },
    service: { ars: 380000, km: 10000 },
    warrantyNote: 'Consultá la ficha oficial de pickup.',
    sourceNote: 'Precio de reservas ~USD 59.990.',
    pros: ['Caja y 4×4', 'PHEV para campo y ruta', 'Mayor comisión y puntos'],
    cons: ['Ticket alto', 'Consumo y tamaño urbanos'],
  },
  'seal-5': {
    slug: 'seal-5',
    headline: 'Sedán PHEV de la gama Seal.',
    combinedRangeKm: 'PHEV',
    consumption: { l100: 4.6 },
    service: { ars: 280000, km: 12000 },
    warrantyNote: 'Consultá ficha oficial.',
    sourceNote: 'USD 31.990. El descuento de USD 1.000 era solo de septiembre 2026.',
    pros: ['Sedán para quienes no quieren SUV', 'PHEV'],
    cons: ['No estaba en el canvas original', 'Promos vencidas no se publican como vigentes'],
  },
  'seal-u': {
    slug: 'seal-u',
    headline: 'SUV PHEV GS. Garantía de 8 años del sistema híbrido confirmada para este modelo.',
    consumption: { l100: 5.0 },
    service: { ars: 320000, km: 12000 },
    warrantyNote: '8 años para el sistema híbrido (Seal U). No extender a toda la gama.',
    sourceNote: 'USD 47.990 versión GS.',
    pros: ['SUV más grande', 'Garantía híbrida confirmada'],
    cons: ['Precio por encima del Song Pro', 'Fuera del canvas de 5 modelos'],
  },
}

export function getSpecs(slug: string) {
  return SPECS[slug]
}
