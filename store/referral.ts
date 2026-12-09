import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface ReferralState {
  code: string
  setCode: (code: string) => void
}

export const useReferralStore = create<ReferralState>()(
  persist(
    (set) => ({
      code: '',
      setCode: (code) => set({ code: code.trim().toUpperCase() }),
    }),
    { name: 'byd-ref-code' },
  ),
)
