import type { DesktopItem } from '../types'

// ★ 桌面图标 & 文件夹内容 —— 新增/调整内容改这里。
//
// 约定：
// - note 的 file 指向 public/notes/ 下的 .md（也会在 public/data/notes.json 登记元信息）
// - pdf  的 pdf  指向 public/pdfs/ 下的 .pdf
// - daily 打开 AI 日报 App（数据来自远程 feed.json）
//
// P0 桌面：读书笔记(文件夹)、AI 日报、AI 报告(文件夹)。
// 项目 / 作品集 / 照片 属于 P1，暂不放。
export const DESKTOP_ITEMS: DesktopItem[] = [
  {
    id: 'notes',
    label: '读书笔记',
    kind: 'folder',
    children: [
      {
        id: 'note-thinking',
        label: '《思考，快与慢》',
        kind: 'note',
        file: 'thinking-fast-slow.md',
      },
      {
        id: 'note-almanack',
        label: '《纳瓦尔宝典》',
        kind: 'note',
        file: 'almanack.md',
      },
      {
        id: 'note-courage',
        label: '《被讨厌的勇气》',
        kind: 'note',
        file: 'courage.md',
      },
      {
        id: 'note-principles',
        label: '《原则》',
        kind: 'note',
        file: 'principles.md',
      },
    ],
  },
  {
    id: 'daily',
    label: 'AI 日报',
    kind: 'daily',
  },
  {
    id: 'reports',
    label: 'AI 报告',
    kind: 'folder',
    children: [
      {
        id: 'pdf-sample',
        label: '示例报告.pdf',
        kind: 'pdf',
        pdf: 'sample.pdf',
      },
    ],
  },
]
