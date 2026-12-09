# BYD Drivers Argentina

Canal de venta de autos nuevos de marcas chinas electrificadas, basado en dueños-embajadores.

Repo: `delphsoft/automkt` · Stack: Next.js + Tailwind + Zustand + Supabase.

## Producto

Quien ya maneja un BYD comparte su link. Cuando un conocido compra y le entregan el auto en concesionaria oficial, el referente cobra comisión (monto fijo por modelo, ~3%) y suma puntos.

BYD está activo. Geely y Leapmotor figuran en la base con programa apagado hasta acuerdo.

## Desarrollo

```bash
npm install
cp .env.example .env.local
npm run dev
```

Sin `NEXT_PUBLIC_SUPABASE_URL` el sitio corre en **modo demo**.

Sin `ANTHROPIC_API_KEY` el asesor usa solo el motor de reglas (`lib/advisor.ts`). Con clave, Claude explica el veredicto en el servidor (`app/api/advisor`).

Migraciones: `supabase/002_multibrand_referrals.sql`, `003_geely_leapmotor.sql`, `004_specs_update.sql`.

## Honestidad de copy

No se publican métricas inventadas (referentes, USD pagados, % de velocidad). RENAPER está marcado Próximamente. Seguros: derivación a productor matriculado. Garantía 8 años del híbrido: Seal U.

## Rutas

- `/` home Bergo
- `/modelo/[slug]` ficha
- `/comunidad` red de carga
- `/dueno` panel referente
- `/admin` catálogo y pedidos demo
