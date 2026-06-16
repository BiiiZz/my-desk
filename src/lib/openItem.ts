import { useWindows } from '../store/windows'
import type { DesktopItem } from '../types'

// 把一个桌面/文件夹条目翻译成「打开窗口」动作。
// 返回 true 表示已处理；link 类直接开新标签页。
export function openItem(item: DesktopItem): void {
  const open = useWindows.getState().open

  switch (item.kind) {
    case 'folder':
      open({
        type: 'finder',
        title: item.label,
        appName: item.label,
        payload: { folderId: item.id },
        w: 760,
        h: 460,
      })
      break
    case 'note':
      open({
        type: 'note',
        title: item.label,
        appName: '备忘录',
        payload: { noteFile: item.file, noteTitle: item.label },
        w: 600,
        h: 460,
      })
      break
    case 'pdf':
      open({
        type: 'pdf',
        title: item.label,
        appName: '预览',
        payload: { pdfFile: item.pdf },
        w: 720,
        h: 540,
      })
      break
    case 'daily':
      open({
        type: 'daily',
        title: 'AI 日报',
        appName: 'AI 日报',
        w: 640,
        h: 520,
      })
      break
    case 'link':
      if (item.url) window.open(item.url, '_blank', 'noopener')
      break
  }
}
