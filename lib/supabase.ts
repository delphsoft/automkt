import { createClient, type SupabaseClient } from '@supabase/supabase-js'

const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? ''
const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? ''

export const isDemoMode = !url || !anon

export function getSupabase(): SupabaseClient | null {
  if (isDemoMode) return null
  return createClient(url, anon)
}

/** Legacy named export used by P2P hooks. Null-safe proxy in demo. */
export const supabase = new Proxy({} as SupabaseClient, {
  get(_t, prop) {
    const real = getSupabase()
    if (!real) {
      if (prop === 'auth') {
        return {
          getSession: async () => ({ data: { session: null }, error: null }),
          onAuthStateChange: () => ({ data: { subscription: { unsubscribe() {} } } }),
          signUp: async () => ({ data: { user: null }, error: { message: 'Modo demo: configurá Supabase' } }),
          signInWithPassword: async () => ({ data: { user: null }, error: { message: 'Modo demo: configurá Supabase' } }),
          signOut: async () => ({ error: null }),
        }
      }
      return () => {
        throw new Error('Supabase no configurado (modo demo)')
      }
    }
    return (real as unknown as Record<string | symbol, unknown>)[prop]
  },
})
