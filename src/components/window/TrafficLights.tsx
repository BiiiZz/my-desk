import { TRAFFIC_GLYPHS } from '../../lib/icons'

// 红黄绿三个交通灯。红=关闭（必做）；黄/绿在 P0 也触发关闭/装饰。
export default function TrafficLights({ onClose }: { onClose: () => void }) {
  const stop = (e: React.MouseEvent) => e.stopPropagation()
  return (
    <div className="lights flex gap-2 items-center group">
      <button
        onMouseDown={stop}
        onClick={(e) => {
          stop(e)
          onClose()
        }}
        className="w-3 h-3 rounded-full flex items-center justify-center"
        style={{ background: 'var(--tl-close)' }}
        aria-label="关闭"
      >
        <span className="opacity-0 group-hover:opacity-100 transition-opacity w-2 h-2">
          {TRAFFIC_GLYPHS.close}
        </span>
      </button>
      <span
        className="w-3 h-3 rounded-full flex items-center justify-center"
        style={{ background: 'var(--tl-min)' }}
      >
        <span className="opacity-0 group-hover:opacity-100 transition-opacity w-2 h-2">
          {TRAFFIC_GLYPHS.min}
        </span>
      </span>
      <span
        className="w-3 h-3 rounded-full flex items-center justify-center"
        style={{ background: 'var(--tl-zoom)' }}
      >
        <span className="opacity-0 group-hover:opacity-100 transition-opacity w-2 h-2">
          {TRAFFIC_GLYPHS.zoom}
        </span>
      </span>
    </div>
  )
}
