import { create } from 'zustand'

interface ToastStore {
  message: string | null
  show: (msg: string) => void
}

let timer: ReturnType<typeof setTimeout> | null = null

export const useToast = create<ToastStore>((set) => ({
  message: null,
  show: (msg) => {
    set({ message: msg })
    if (timer) clearTimeout(timer)
    timer = setTimeout(() => set({ message: null }), 1800)
  },
}))
