// ★ Dock 图标清单。
// action：
//  - { kind: 'openFolder', folderId } 打开某个桌面文件夹
//  - { kind: 'openDaily' }            打开 AI 日报
//  - { kind: 'placeholder' }          占位（点击只弹跳 + toast）
export type DockAction =
  | { kind: 'openFolder'; folderId: string }
  | { kind: 'openDaily' }
  | { kind: 'placeholder' }

export interface DockApp {
  id: string
  label: string
  gradient: string
  icon: string // src/lib/icons.tsx 里的图标 key
  action: DockAction
}

export const DOCK_APPS: DockApp[] = [
  {
    id: 'finder',
    label: '访达',
    gradient: 'linear-gradient(160deg,#54b3ff,#2179de)',
    icon: 'finder',
    action: { kind: 'openFolder', folderId: 'notes' },
  },
  {
    id: 'daily',
    label: 'AI 日报',
    gradient: 'linear-gradient(160deg,#ffd84a,#ffb62e)',
    icon: 'daily',
    action: { kind: 'openDaily' },
  },
  {
    id: 'reports',
    label: 'AI 报告',
    gradient: 'linear-gradient(160deg,#ff8a9b,#ff5e7e)',
    icon: 'pdf',
    action: { kind: 'openFolder', folderId: 'reports' },
  },
  {
    id: 'settings',
    label: '设置',
    gradient: 'linear-gradient(160deg,#d7d9e0,#9aa0ad)',
    icon: 'gear',
    action: { kind: 'placeholder' },
  },
]
