import { useEffect, useState } from 'react'
import { FEED_URL } from '../../../config/feed'
import { openItem } from '../../../lib/openItem'
import { DESKTOP_ITEMS } from '../../../config/desktopItems'
import type { Feed } from '../../../types'

// 左上角 AI 日报组件：显示今日前几条标题，点击打开日报 App。
export default function DailyWidget() {
  const [feed, setFeed] = useState<Feed | null>(null)

  useEffect(() => {
    fetch(FEED_URL)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then(setFeed)
      .catch(() => setFeed(null))
  }, [])

  function openDaily() {
    const daily = DESKTOP_ITEMS.find((it) => it.kind === 'daily')
    if (daily) openItem(daily)
  }

  const rows = feed?.news?.slice(0, 3) ?? []

  return (
    <div
      className="overflow-hidden"
      style={{
        background: 'rgba(255,255,255,.92)',
        borderRadius: 20,
        boxShadow: '0 8px 30px rgba(0,0,0,.22)',
        backdropFilter: 'blur(8px)',
      }}
    >
      <button
        onClick={openDaily}
        className="flex items-center gap-2 w-full text-left"
        style={{
          padding: '9px 14px',
          background: 'linear-gradient(180deg,#ffd84a,#ffc62e)',
          color: '#fff',
        }}
      >
        <svg viewBox="0 0 16 16" width={17} height={17} fill="#fff">
          <path d="M2 4a2 2 0 0 1 2-2h3l1.5 1.5H12a2 2 0 0 1 2 2V12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z" />
        </svg>
        <span className="font-semibold" style={{ fontSize: 14 }}>
          AI 日报
        </span>
      </button>
      <div>
        {rows.length === 0 && (
          <div style={{ padding: '11px 16px', fontSize: 13, color: '#999' }}>
            点击查看今日 AI 资讯
          </div>
        )}
        {rows.map((n, i) => (
          <button
            key={i}
            onClick={openDaily}
            className="block w-full text-left hover:bg-black/[.035]"
            style={{
              padding: '11px 16px',
              fontSize: 13,
              color: '#333',
              borderBottom: i < rows.length - 1 ? '.5px solid #ececec' : 'none',
            }}
          >
            <span className="line-clamp-2">{n.title}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
