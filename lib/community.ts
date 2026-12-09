export const CHARGE_NETWORK = {
  asOf: 'junio 2026',
  publicPoints: 318,
  year2022: 71,
  operators: [
    { name: 'Chargebox', points: 147 },
    { name: 'YPF', points: 33 },
    { name: 'Shell', points: 29 },
    { name: 'Otros', points: 102 },
  ],
  plugInGrowth: 'Los enchufables pasaron de ~3.000 a más de 18.000 en siete meses (Chargebox).',
  billing: [
    { name: 'YPF', note: 'Cobra por kWh con planes prepagos (50 kWh $39.900 hasta 500 kWh $290.100).' },
    { name: 'Shell', note: 'Cobra por tiempo de uso.' },
    { name: 'Puma', note: 'Opera con Chargebox.' },
    { name: 'Axion', note: 'Reestructura su plan.' },
  ],
  cordoba: {
    ypf50kw: [
      'Capdevila 2946',
      'Capdevila 3618',
      'Ejército Argentino 6500',
    ],
    center22kw: 'Un punto de 22 kW en el centro',
    capitalGuide: 9,
  },
  routeBACordoba: 'Parada sugerida en Rosario o Funes.',
  homeCharger: {
    usd: 'USD 1.000 a 1.500 en promedio',
    board: 'Tablero específico con diferencial tipo A o B, cable de 6 mm² para 32 A',
    who: 'Lo instala un profesional habilitado',
  },
  sourceNote: 'Datos con fuente, a revisar antes de publicar como cifra oficial del sitio.',
}

export const CITIES = ['CABA', 'GBA', 'Córdoba', 'Rosario', 'Mendoza', 'Toda Argentina'] as const
