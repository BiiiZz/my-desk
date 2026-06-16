import { useEffect, useRef, useState } from 'react'
import { SITE } from '../../config/site'
import { useClock } from '../../lib/useClock'
import { wallpaperStyle } from '../../lib/wallpaper'

export default function LoginScreen({ onEnter }: { onEnter: () => void }) {
  const { time, date } = useClock()
  const [booting, setBooting] = useState(false)
  const [fading, setFading] = useState(false)
  const started = useRef(false)

  function start() {
    if (started.current) return
    started.current = true
    setBooting(true)
    // 进度条约 1.5s，走完淡出再进桌面
    setTimeout(() => setFading(true), 1500)
    setTimeout(onEnter, 1500 + 500)
  }

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Enter') start()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <div
      className="fixed inset-0 transition-opacity duration-500"
      style={{ ...wallpaperStyle(), opacity: fading ? 0 : 1 }}
    >
      {/* 顶部时钟 */}
      <div className="absolute left-0 right-0 text-center text-white" style={{ top: '7%' }}>
        <div
          className="text-[18px] font-medium opacity-90"
          style={{ textShadow: '0 1px 8px rgba(0,0,0,.25)' }}
        >
          {date}
        </div>
        <div
          className="font-semibold leading-none mt-0.5"
          style={{
            fontSize: 96,
            letterSpacing: '-2px',
            color: 'rgba(255,255,255,.92)',
            textShadow: '0 2px 20px rgba(0,0,0,.25)',
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          {time}
        </div>
      </div>

      {/* 头像 + 名字 + 进度条 */}
      <div
        className="absolute left-0 right-0 flex flex-col items-center gap-4"
        style={{ bottom: '8%' }}
      >
        <button
          onClick={start}
          className="flex flex-col items-center gap-[9px] outline-none group"
          aria-label="登录进入桌面"
          style={{ opacity: booting ? 0.45 : 1, transition: 'opacity .3s' }}
        >
          <div
            className="w-[62px] h-[62px] rounded-full flex items-center justify-center overflow-hidden transition-transform duration-300 ease-macos group-hover:scale-105"
            style={{
              background: SITE.avatar
                ? undefined
                : 'linear-gradient(150deg,#8ec5ff,#5b7cfa)',
              boxShadow:
                '0 4px 16px rgba(0,0,0,.3),inset 0 0 0 2px rgba(255,255,255,.25)',
            }}
          >
            {SITE.avatar ? (
              <img src={SITE.avatar} alt="" className="w-full h-full object-cover" />
            ) : (
              <svg viewBox="0 0 24 24" width={40} height={40} fill="rgba(255,255,255,.95)">
                <path d="M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10zm0 2c-4 0-8 2-8 5v1h16v-1c0-3-4-5-8-5z" />
              </svg>
            )}
          </div>
          <div
            className="text-white text-[15px] font-medium"
            style={{ textShadow: '0 1px 6px rgba(0,0,0,.3)' }}
          >
            {SITE.userName}
          </div>
        </button>

        {/* 开机进度条 */}
        <div
          className="h-1.5 transition-opacity duration-300"
          style={{ opacity: booting ? 1 : 0 }}
        >
          <div
            className="w-[200px] h-1.5 rounded-full overflow-hidden"
            style={{ background: 'rgba(255,255,255,.25)' }}
          >
            <div
              className="h-full rounded-full bg-white"
              style={{
                width: 0,
                animation: booting ? 'bootFill 1.5s ease forwards' : 'none',
              }}
            />
          </div>
        </div>

        {!booting && (
          <div className="text-white/70 text-[12px]">点击头像或按回车进入</div>
        )}
      </div>
    </div>
  )
}
