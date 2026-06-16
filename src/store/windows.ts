import { create } from 'zustand'
import type { WindowState, WindowType, WindowPayload } from '../types'

let idCounter = 0
let zCounter = 100
let openCounter = 0

interface OpenArgs {
  type: WindowType
  title: string
  appName: string
  payload?: WindowPayload
  w?: number
  h?: number
}

interface WindowsStore {
  windows: WindowState[]
  open: (args: OpenArgs) => void
  close: (id: string) => void
  focus: (id: string) => void
  move: (id: string, x: number, y: number) => void
  // 当前置于最前的窗口的 app 名（菜单栏用）；无窗口时为「访达」
  activeAppName: () => string
}

// 计算新窗口的初始位置：居中 + 层叠偏移，避免完全重叠
function nextRect(w: number, h: number) {
  const off = (openCounter % 6) * 26
  openCounter++
  const vw = window.innerWidth
  const vh = window.innerHeight
  const x = Math.max(40, (vw - w) / 2 + off - 70)
  const y = Math.max(40, (vh - h) / 2 + off - 50)
  return { x, y }
}

export const useWindows = create<WindowsStore>((set, get) => ({
  windows: [],

  open: ({ type, title, appName, payload, w = 580, h = 440 }) => {
    // 同一文档已打开则直接置顶，不重复开
    const existing = get().windows.find(
      (win) =>
        win.type === type &&
        win.payload?.noteFile === payload?.noteFile &&
        win.payload?.folderId === payload?.folderId &&
        win.payload?.pdfFile === payload?.pdfFile
    )
    if (existing) {
      get().focus(existing.id)
      return
    }

    const { x, y } = nextRect(w, h)
    const id = `win-${idCounter++}`
    const zIndex = ++zCounter
    set((s) => ({
      windows: [
        ...s.windows,
        { id, type, title, appName, payload, x, y, w, h, zIndex },
      ],
    }))
  },

  close: (id) => {
    // 先打关闭动画标记，动画结束后真正移除
    set((s) => ({
      windows: s.windows.map((w) =>
        w.id === id ? { ...w, closing: true } : w
      ),
    }))
    setTimeout(() => {
      set((s) => ({ windows: s.windows.filter((w) => w.id !== id) }))
    }, 180)
  },

  focus: (id) => {
    const zIndex = ++zCounter
    set((s) => ({
      windows: s.windows.map((w) => (w.id === id ? { ...w, zIndex } : w)),
    }))
  },

  move: (id, x, y) => {
    set((s) => ({
      windows: s.windows.map((w) => (w.id === id ? { ...w, x, y } : w)),
    }))
  },

  activeAppName: () => {
    const live = get().windows.filter((w) => !w.closing)
    if (live.length === 0) return '访达'
    return live.reduce((top, w) => (w.zIndex > top.zIndex ? w : top)).appName
  },
}))
