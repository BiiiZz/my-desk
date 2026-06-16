import { useRef } from 'react'
import type { ReactNode } from 'react'
import { useWindows } from '../../store/windows'
import type { WindowState } from '../../types'
import TrafficLights from './TrafficLights'

// 通用窗口框架：标题栏 + 红绿灯 + 拖动 + 点击置顶 + 关闭动画。
// 具体内容通过 children 注入。
export default function Window({
  win,
  children,
}: {
  win: WindowState
  children: ReactNode
}) {
  const { close, focus, move } = useWindows()
  const dragRef = useRef<{ ox: number; oy: number } | null>(null)

  function onTitleMouseDown(e: React.MouseEvent) {
    // 点红绿灯不拖
    if ((e.target as HTMLElement).closest('.lights')) return
    focus(win.id)
    dragRef.current = { ox: e.clientX - win.x, oy: e.clientY - win.y }
    document.body.style.cursor = 'grabbing'

    const onMove = (ev: MouseEvent) => {
      if (!dragRef.current) return
      const x = Math.max(0, Math.min(window.innerWidth - 90, ev.clientX - dragRef.current.ox))
      const y = Math.max(28, ev.clientY - dragRef.current.oy)
      move(win.id, x, y)
    }
    const onUp = () => {
      dragRef.current = null
      document.body.style.cursor = ''
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseup', onUp)
    }
    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseup', onUp)
  }

  return (
    <div
      className={`absolute flex flex-col overflow-hidden ${
        win.closing ? 'win-closing' : 'win-open'
      }`}
      style={{
        left: win.x,
        top: win.y,
        width: win.w,
        height: win.h,
        zIndex: win.zIndex,
        background: '#fff',
        borderRadius: 11,
        minWidth: 380,
        minHeight: 240,
        boxShadow:
          '0 22px 70px rgba(0,0,0,.35),0 0 0 .5px rgba(0,0,0,.18)',
      }}
      onMouseDown={() => focus(win.id)}
    >
      {/* 标题栏 */}
      <div
        onMouseDown={onTitleMouseDown}
        className="flex items-center px-3 gap-2 flex-shrink-0 cursor-default"
        style={{
          height: 38,
          background: 'linear-gradient(#fcfcfc,#f1f1f1)',
          boxShadow: 'inset 0 -.5px 0 rgba(0,0,0,.1)',
        }}
      >
        <TrafficLights onClose={() => close(win.id)} />
        <div
          className="flex-1 text-center font-semibold pointer-events-none truncate"
          style={{ fontSize: 13.5, color: '#3a3a3a', marginLeft: -52 }}
        >
          {win.title}
        </div>
      </div>

      {/* 内容 */}
      <div className="flex-1 min-h-0 flex overflow-hidden">{children}</div>
    </div>
  )
}
