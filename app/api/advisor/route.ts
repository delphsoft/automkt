import { NextRequest, NextResponse } from 'next/server'
import {
  emptyProfile,
  extractProfileFromText,
  recommend,
  explainPrompt,
  type AdvisorProfile,
} from '@/lib/advisor'

const WINDOW_MS = 60_000
const MAX_PER_MIN = 10
const MAX_MESSAGES = 12
const hits = new Map<string, number[]>()

function ipOf(req: NextRequest) {
  return req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'local'
}

function limited(ip: string) {
  const now = Date.now()
  const arr = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS)
  if (arr.length >= MAX_PER_MIN) {
    hits.set(ip, arr)
    return true
  }
  arr.push(now)
  hits.set(ip, arr)
  return false
}

export async function POST(req: NextRequest) {
  const ip = ipOf(req)
  if (limited(ip)) {
    return NextResponse.json({ error: 'Demasiadas consultas. Esperá un minuto.' }, { status: 429 })
  }

  let body: { profile?: Partial<AdvisorProfile>; messages?: { role: string; content: string }[] }
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'JSON inválido' }, { status: 400 })
  }

  const messages = (body.messages ?? []).slice(-MAX_MESSAGES)
  let profile: AdvisorProfile = { ...emptyProfile(), ...body.profile }
  for (const m of messages) {
    if (m.role === 'user') profile = extractProfileFromText(m.content, profile)
  }

  const verdict = recommend(profile)
  const key = process.env.ANTHROPIC_API_KEY
  let explanation = verdict.narrativa

  if (key) {
    try {
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          'x-api-key': key,
          'anthropic-version': '2023-06-01',
        },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 400,
          messages: [{ role: 'user', content: explainPrompt(profile, verdict) }],
        }),
      })
      const data = await res.json()
      const text = data?.content?.find((b: { type: string }) => b.type === 'text')?.text
      if (text) explanation = text
    } catch {
      // keep rules narrative
    }
  }

  return NextResponse.json({
    profile,
    verdict: { ...verdict, narrativa: explanation },
    hasLlm: Boolean(key),
    privacy: 'El texto del chat se envía a Anthropic solo si hay ANTHROPIC_API_KEY en el servidor.',
  })
}
