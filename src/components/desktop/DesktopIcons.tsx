import { useState } from 'react'
import { DESKTOP_ITEMS } from '../../config/desktopItems'
import { DesktopGlyph } from '../../lib/icons'
import { openItem } from '../../lib/openItem'

export default function DesktopIcons() {
  const [selected, setSelected] = useState<string | null>(null)

  return (
    <div
      className="absolute flex flex-col gap-1.5"
      style={{ top: 46, right: 24, zIndex: 20 }}
    >
      {DESKTOP_ITEMS.map((it) => {
        const isSel = selected === it.id
        return (
          <button
            key={it.id}
            onClick={(e) => {
              e.stopPropagation()
              setSelected(it.id)
            }}
            onDoubleClick={() => openItem(it)}
            className="flex flex-col items-center gap-1.5 rounded-lg"
            style={{
              width: 96,
              padding: '8px 6px 6px',
              background: isSel ? 'rgba(255,255,255,.22)' : undefined,
            }}
          >
            <span
              className="flex items-center justify-center"
              style={{
                width: 58,
                height: 50,
                filter: 'drop-shadow(0 4px 6px rgba(0,0,0,.28))',
              }}
            >
              <DesktopGlyph kind={it.kind === 'note' ? 'note' : it.kind} size={58} />
            </span>
            <span
              className="text-center leading-tight"
              style={{
                fontSize: 12,
                color: '#fff',
                textShadow: isSel ? 'none' : '0 1px 3px rgba(0,0,0,.6)',
                padding: '1px 5px',
                borderRadius: 4,
                background: isSel ? 'var(--accent-blue)' : undefined,
              }}
            >
              {it.label}
            </span>
          </button>
        )
      })}
    </div>
  )
}
