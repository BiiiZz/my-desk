import { useEffect } from 'react'
import { wallpaperStyle } from '../../lib/wallpaper'
import { useWindows } from '../../store/windows'
import { useToast } from '../../store/toast'
import MenuBar from './MenuBar'
import Dock from './Dock'
import DesktopIcons from './DesktopIcons'
import DailyWidget from './widgets/DailyWidget'
import CalendarWidget from './widgets/CalendarWidget'
import WindowManager from '../window/WindowManager'

export default function Desktop() {
  const windows = useWindows((s) => s.windows)
  const close = useWindows((s) => s.close)
  const message = useToast((s) => s.message)

  // Esc 关闭最前窗口
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key !== 'Escape') return
      const live = windows.filter((w) => !w.closing)
      if (live.length === 0) return
      const top = live.reduce((t, w) => (w.zIndex > t.zIndex ? w : t))
      close(top.id)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [windows, close])

  return (
    <div
      className="fixed inset-0 animate-[winOpen_.5s_ease]"
      style={wallpaperStyle()}
    >
      <MenuBar />

      {/* 左上角组件 */}
      <div
        className="absolute flex flex-col gap-4"
        style={{ top: 46, left: 22, width: 250, zIndex: 20 }}
      >
        <DailyWidget />
        <CalendarWidget />
      </div>

      <DesktopIcons />

      <WindowManager />

      <Dock />

      {/* Toast */}
      <div
        className="absolute left-1/2 -translate-x-1/2 transition-opacity"
        style={{
          bottom: 92,
          background: 'rgba(0,0,0,.78)',
          color: '#fff',
          fontSize: 13,
          padding: '8px 16px',
          borderRadius: 10,
          opacity: message ? 1 : 0,
          zIndex: 60,
          pointerEvents: 'none',
          backdropFilter: 'blur(10px)',
        }}
      >
        {message}
      </div>
    </div>
  )
}
