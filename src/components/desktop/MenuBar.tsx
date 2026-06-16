import { useWindows } from '../../store/windows'
import { useClock } from '../../lib/useClock'

const MENUS = ['文件', '编辑', '显示', '前往', '窗口', '帮助']

export default function MenuBar() {
  const windows = useWindows((s) => s.windows)
  const { menubar } = useClock()

  // 最高 zIndex 的窗口决定当前 app 名
  const live = windows.filter((w) => !w.closing)
  const appName =
    live.length === 0
      ? '访达'
      : live.reduce((top, w) => (w.zIndex > top.zIndex ? w : top)).appName

  return (
    <div
      className="vibrancy absolute top-0 left-0 right-0 flex items-center px-3 gap-[18px] text-white"
      style={{
        height: 'var(--menubar-h)',
        fontSize: 13.5,
        background: 'rgba(255,255,255,.18)',
        boxShadow: 'inset 0 -.5px 0 rgba(255,255,255,.15)',
        zIndex: 40,
      }}
    >
      <span style={{ fontSize: 15 }}>{''}</span>
      <span className="font-semibold" style={{ minWidth: 34 }}>
        {appName}
      </span>
      {MENUS.map((m) => (
        <span key={m} className="opacity-90 cursor-default hidden sm:inline">
          {m}
        </span>
      ))}
      <span className="flex-1" />
      <div className="flex items-center gap-3.5" style={{ fontSize: 13, opacity: 0.95 }}>
        {/* 电量 */}
        <svg width="22" height="13" viewBox="0 0 24 14">
          <rect x="1" y="2" width="19" height="10" rx="3" fill="none" stroke="#fff" strokeOpacity=".6" />
          <rect x="3" y="4" width="14" height="6" rx="1.5" fill="#fff" />
          <rect x="21" y="5" width="2" height="4" rx="1" fill="#fff" fillOpacity=".6" />
        </svg>
        {/* Wi-Fi */}
        <svg width="18" height="13" viewBox="0 0 18 13">
          <path d="M9 11l2-2a3 3 0 0 0-4 0z" fill="#fff" />
          <path d="M5.5 7.5a5 5 0 0 1 7 0" stroke="#fff" strokeWidth="1.4" fill="none" strokeLinecap="round" />
          <path d="M3 5a8.5 8.5 0 0 1 12 0" stroke="#fff" strokeWidth="1.4" fill="none" strokeLinecap="round" opacity=".7" />
        </svg>
        {/* 搜索 */}
        <svg width="15" height="15" viewBox="0 0 16 16">
          <circle cx="7" cy="7" r="5" fill="none" stroke="#fff" strokeWidth="1.5" />
          <line x1="11" y1="11" x2="14.5" y2="14.5" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        <span style={{ fontVariantNumeric: 'tabular-nums' }}>{menubar}</span>
      </div>
    </div>
  )
}
