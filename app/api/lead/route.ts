import { NextRequest, NextResponse } from 'next/server'
import { getSupabase, isDemoMode } from '@/lib/supabase'

export async function POST(req: NextRequest) {
  let body: {
    name?: string
    email?: string
    phone?: string
    city?: string
    modelSlug?: string
    referrerCode?: string
    profile?: unknown
    summary?: string
  }
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'JSON inválido' }, { status: 400 })
  }

  if (isDemoMode) {
    return NextResponse.json({
      ok: true,
      demo: true,
      id: `demo-${Date.now()}`,
      message: 'Lead guardado en modo demo. Conectá Supabase y corré las migraciones.',
    })
  }

  const db = getSupabase()
  if (!db) {
    return NextResponse.json({
      ok: true,
      demo: true,
      id: `demo-${Date.now()}`,
      message: 'Sin cliente Supabase. Lead no persistido.',
    })
  }

  try {
    const { data, error } = await db.rpc('create_lead', {
      p_name: body.name ?? 'Lead',
      p_email: body.email ?? null,
      p_phone: body.phone ?? null,
      p_city: body.city ?? null,
      p_model_slug: body.modelSlug ?? null,
      p_referrer_code: body.referrerCode ?? null,
      p_profile: body.profile ?? {},
      p_summary: body.summary ?? null,
    })
    if (error) {
      return NextResponse.json({
        ok: true,
        demo: true,
        id: `demo-${Date.now()}`,
        message: `Supabase aún no tiene create_lead (${error.message}). Corré supabase/002_multibrand_referrals.sql.`,
      })
    }
    return NextResponse.json({ ok: true, id: data })
  } catch (err) {
    return NextResponse.json({
      ok: true,
      demo: true,
      id: `demo-${Date.now()}`,
      message: `No se pudo persistir el lead: ${err instanceof Error ? err.message : 'error'}`,
    })
  }
}
