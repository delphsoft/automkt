-- Geely y Leapmotor en catálogo; programa apagado hasta acuerdo firmado.

insert into public.brands (slug, name, program_active) values
  ('geely', 'Geely', false),
  ('leapmotor', 'Leapmotor', false)
on conflict (slug) do update set program_active = false;

insert into public.models (slug, brand_slug, name, powertrain, price_usd, commission_usd, points, program_active, reserve_usd) values
  ('geely-ex5', 'geely', 'Geely EX5', 'BEV', 34200, 0, 0, false, 0),
  ('geely-icon', 'geely', 'Geely Icon', 'ICE', 30800, 0, 0, false, 0),
  ('leapmotor-b10', 'leapmotor', 'Leapmotor B10', 'REEV', 31990, 0, 0, false, 0),
  ('leapmotor-c10', 'leapmotor', 'Leapmotor C10', 'REEV', 35500, 0, 0, false, 0)
on conflict (slug) do update set program_active = false, commission_usd = 0, points = 0;
