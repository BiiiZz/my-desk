import { DESKTOP_ITEMS } from '../../config/desktopItems'
import { DesktopGlyph } from '../../lib/icons'
import { openItem } from '../../lib/openItem'
import type { DesktopItem } from '../../types'

// Finder 侧边栏（视觉为主）
const SIDEBAR: { header?: string; label?: string; active?: boolean }[] = [
  { header: '个人收藏' },
  { label: '最近使用' },
  { label: '桌面', active: true },
  { label: '文稿' },
  { label: '下载' },
  { header: '位置' },
  { label: 'iCloud 云盘' },
  { label: 'bellabi' },
]

function findFolder(id?: string): DesktopItem | undefined {
  return DESKTOP_ITEMS.find((it) => it.id === id && it.kind === 'folder')
}

export default function Finder({ folderId }: { folderId?: string }) {
  const folder = findFolder(folderId)
  const items = folder?.children ?? []

  return (
    <div className="flex w-full h-full">
      {/* 侧边栏 */}
      <div
        className="vibrancy flex-shrink-0 overflow-auto p-2"
        style={{
          width: 190,
          background: 'rgba(244,244,246,.78)',
          borderRight: '.5px solid rgba(0,0,0,.08)',
        }}
      >
        {SIDEBAR.map((s, i) =>
          s.header ? (
            <div
              key={i}
              className="font-semibold px-2 pt-2.5 pb-1"
              style={{ fontSize: 11.5, color: '#9b9b9f' }}
            >
              {s.header}
            </div>
          ) : (
            <div
              key={i}
              className="flex items-center gap-2 px-2 py-1 rounded-md whitespace-nowrap"
              style={{
                fontSize: 13.5,
                color: '#333',
                background: s.active ? 'rgba(0,0,0,.09)' : undefined,
              }}
            >
              <span
                className="w-2.5 h-2.5 rounded-[3px] flex-shrink-0"
                style={{ background: '#9bbcf0' }}
              />
              {s.label}
            </div>
          )
        )}
      </div>

      {/* 内容网格 */}
      <div className="flex-1 overflow-auto p-[18px] bg-white">
        <div
          className="grid content-start"
          style={{
            gridTemplateColumns: 'repeat(auto-fill,96px)',
            gap: '14px 6px',
          }}
        >
          {items.map((it) => (
            <button
              key={it.id}
              onDoubleClick={() => openItem(it)}
              className="flex flex-col items-center gap-1.5 p-2 rounded-lg hover:bg-black/[.04] text-center"
            >
              <span
                className="flex items-center justify-center"
                style={{
                  width: 52,
                  height: 52,
                  filter: 'drop-shadow(0 2px 3px rgba(0,0,0,.14))',
                }}
              >
                <DesktopGlyph
                  kind={it.kind === 'folder' ? 'folder' : it.kind}
                  size={it.kind === 'folder' ? 52 : 40}
                />
              </span>
              <span
                className="leading-tight break-words"
                style={{ fontSize: 12, color: '#333' }}
              >
                {it.label}
              </span>
            </button>
          ))}
          {items.length === 0 && (
            <div className="text-sm text-black/40 col-span-full">空文件夹</div>
          )}
        </div>
      </div>
    </div>
  )
}
