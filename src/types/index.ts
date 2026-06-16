// 窗口内容类型
export type WindowType = 'finder' | 'note' | 'daily' | 'pdf'

// 一个打开中的窗口的运行时状态
export interface WindowState {
  id: string
  type: WindowType
  title: string
  appName: string // 显示在菜单栏的 app 名
  payload?: WindowPayload
  x: number
  y: number
  w: number
  h: number
  zIndex: number
  closing?: boolean
}

// 不同窗口类型携带的数据
export interface WindowPayload {
  folderId?: string // finder：打开哪个文件夹
  noteFile?: string // note：读哪个 markdown
  noteTitle?: string
  pdfFile?: string // pdf：读哪个 pdf
}

// 桌面 / 文件夹里的一个条目
export type DesktopItemKind = 'folder' | 'note' | 'pdf' | 'link' | 'daily'

export interface DesktopItem {
  id: string
  label: string
  kind: DesktopItemKind
  // folder：内含条目
  children?: DesktopItem[]
  // note：markdown 文件名（位于 public/notes/）
  file?: string
  // pdf：pdf 文件名（位于 public/pdfs/）
  pdf?: string
  // link：外部链接
  url?: string
}

// ===== AI 日报 feed.json 结构（PRD §12 实测） =====
export interface FeedNews {
  title: string
  summary?: string
  url?: string
  source?: string
  publishedAt?: string
  type?: string
}
export interface FeedTrend {
  title: string
  desc?: string
  ref?: string
}
export interface FeedProduct {
  name: string
  tagline?: string
  url?: string
}
export interface Feed {
  generatedAt?: string
  news: FeedNews[]
  trends: FeedTrend[]
  products: FeedProduct[]
  stats?: { total?: number; products?: number; trends?: number }
}

// 读书笔记清单 (public/data/notes.json) 的一条
export interface NoteManifestItem {
  title: string
  file: string
  date?: string
  author?: string
}

// PDF 清单 (public/data/reports.json) 的一条
export interface ReportManifestItem {
  title: string
  file: string
}
