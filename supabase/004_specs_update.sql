-- Specs de producto viven en lib/specs.ts (no en Postgres).
-- Esta migración solo alinea precios/comisiones/puntos con el catálogo vigente.

update public.models set price_usd = 22990, commission_usd = 690, points = 1100 where slug = 'dolphin-mini';
update public.models set price_usd = 29990, commission_usd = 900, points = 1500 where slug = 'yuan-pro';
update public.models set price_usd = 31990, commission_usd = 960, points = 1600 where slug = 'atto-2';
update public.models set price_usd = 34990, commission_usd = 1050, points = 1800 where slug = 'song-pro';
update public.models set price_usd = 59990, commission_usd = 1800, points = 3000 where slug = 'shark';
update public.models set price_usd = 31990, commission_usd = 960, points = 1600 where slug = 'seal-5';
update public.models set price_usd = 47990, commission_usd = 1440, points = 2200 where slug = 'seal-u';
