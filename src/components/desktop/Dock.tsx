import { useState } from 'react'
import { DOCK_APPS } from '../../config/dockApps'
import { DESKTOP_ITEMS } from '../../config/desktopItems'
import { DOCK_GLYPHS } from '../../lib/icons'
import { openItem } from '../../lib/openItem'
import { useWindows } from '../../store/windows'
import { useToast } from '../../store/toast'
import type { DockApp } from '../../config/dockApps'

export default function Dock() {
  const show = useToast((s) => s.show)
  const [bouncing, setBouncing] = useState<string | null>(null)

  function handle(app: DockApp) {
    const a = app.action
    if (a.kind === 'openFolder') {
      const folder = DESKTOP_ITEMS.find((it) => it.id === a.folderId)
      if (folder) openItem(folder)
      return
    }
    if (a.kind === 'openDaily') {
      const daily = DESKTOP_ITEMS.find((it) => it.kind === 'daily')
      if (daily) openItem(daily)
      else
        useWindows.getState().open({
          type: 'daily',
          title: 'AI 日报',
          appName: 'AI 日报',
          w: 640,
          h: 520,
        })
      return
    }
    // 占位
    setBouncing(app.id)
    setTimeout(() => setBouncing(null), 500)
    show(`「${app.label}」是占位图标`)
  }

  return (
    <div
      className="vibrancy-strong absolute left-1/2 -translate-x-1/2 flex items-end gap-2"
      style={{
        bottom: 9,
        padding: '8px 10px',
        height: 72,
        background: 'rgba(255,255,255,.34)',
        borderRadius: 20,
        boxShadow:
          '0 12px 44px rgba(0,0,0,.32),inset 0 .5px 0 rgba(255,255,255,.6)',
        zIndex: 35,
      }}
    >
      {DOCK_APPS.map((app) => (
        <DockTile
          key={app.id}
          app={app}
          bouncing={bouncing === app.id}
          onClick={() => handle(app)}
        />
      ))}
      <div
        className="self-center"
        style={{ width: 0.5, height: 48, background: 'rgba(0,0,0,.18)', margin: '0 2px' }}
      />
      <DockTile
        app={{
          id: 'trash',
          label: '废纸篓',
          gradient: 'linear-gradient(160deg,#fbfbfd,#dfe1e6)',
          icon: 'trash',
          action: { kind: 'placeholder' },
        }}
        bouncing={false}
        onClick={() => show('废纸篓（占位）')}
      />
    </div>
  )
}

function DockTile({
  app,
  bouncing,
  onClick,
}: {
  app: DockApp
  bouncing: boolean
  onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      className="relative group"
      style={{ width: 54, height: 54 }}
    >
      <div
        className={`flex items-center justify-center overflow-hidden transition-transform duration-200 ease-macos group-hover:-translate-y-1 ${
          bouncing ? 'dock-bounce' : ''
        }`}
        style={{ width: 54, height: 54, borderRadius: 13, background: app.gradient }}
      >
        <span style={{ width: 30, height: 30 }}>{DOCK_GLYPHS[app.icon]}</span>
      </div>
      {/* tooltip */}
      <span
        className="vibrancy absolute left-1/2 -translate-x-1/2 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
        style={{
          bottom: '100%',
          marginBottom: 12,
          fontSize: 11,
          color: '#1c1c1c',
          padding: '3px 11px',
          borderRadius: 999,
          background: 'rgba(255,255,255,.5)',
          boxShadow: '0 4px 14px rgba(0,0,0,.16),inset 0 .5px 0 rgba(255,255,255,.7)',
        }}
      >
        {app.label}
      </span>
    </button>
  )
}
