import { useEffect, useState } from 'react'
import { FEED_URL } from '../../config/feed'
import type { Feed } from '../../types'

function fmtDate(iso?: string): string {
  if (!iso) return ''
  const d = new Date(iso)
  if (isNaN(d.getTime())) return iso
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
    d.getDate()
  ).padStart(2, '0')}`
}

export default function DailyPulse() {
  const [feed, setFeed] = useState<Feed | null>(null)
  const [error, setError] = useState(false)

  useEffect(() => {
    fetch(FEED_URL)
      .then((r) => {
        if (!r.ok) throw new Error(String(r.status))
        return r.json()
      })
      .then((d: Feed) => setFeed(d))
      .catch(() => setError(true))
  }, [])

  return (
    <div className="flex-1 overflow-auto" style={{ background: '#fcfcfa' }}>
      <div style={{ maxWidth: 640, margin: '0 auto', padding: '24px 30px' }}>
        <h1 className="font-bold" style={{ fontSize: 21, color: '#1a1a1a' }}>
          AI Daily Pulse
        </h1>
        <div style={{ fontSize: 12, color: '#aaa', margin: '2px 0 16px' }}>
          {feed?.generatedAt ? fmtDate(feed.generatedAt) : '加载中…'}
        </div>

        {error && (
          <div className="text-sm text-red-600">
            无法加载日报数据。请检查网络，或稍后再试。
          </div>
        )}

        {!error && !feed && (
          <div className="text-sm text-black/40">正在拉取今日 AI 资讯…</div>
        )}

        {feed && (
          <>
            <Section title="📰 今日新闻">
              {feed.news?.map((n, i) => (
                <Row key={i}>
                  <a
                    href={n.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium"
                    style={{ fontSize: 13.5, color: '#111' }}
                  >
                    {n.title}
                  </a>
                  {n.summary && (
                    <div style={{ fontSize: 12, color: '#666', marginTop: 2 }}>
                      {n.summary}
                    </div>
                  )}
                  {n.source && (
                    <div
                      style={{
                        fontSize: 11,
                        color: 'var(--accent-blue)',
                        marginTop: 2,
                      }}
                    >
                      来源：{n.source}
                    </div>
                  )}
                </Row>
              ))}
            </Section>

            <Section title="🔍 关键趋势观察">
              {feed.trends?.map((t, i) => (
                <Row key={i}>
                  <div className="font-medium" style={{ fontSize: 13.5, color: '#111' }}>
                    {i + 1}. {t.title}
                  </div>
                  {t.desc && (
                    <div style={{ fontSize: 12, color: '#666', marginTop: 2 }}>
                      {t.desc}
                    </div>
                  )}
                </Row>
              ))}
            </Section>

            <Section title="🚀 Product Hunt">
              {feed.products?.map((p, i) => (
                <Row key={i}>
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium"
                    style={{ fontSize: 13.5, color: '#111' }}
                  >
                    {p.name}
                  </a>
                  {p.tagline && (
                    <div style={{ fontSize: 12, color: '#666', marginTop: 2 }}>
                      {p.tagline}
                    </div>
                  )}
                </Row>
              ))}
            </Section>
          </>
        )}
      </div>
    </div>
  )
}

function Section({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <div className="mb-2">
      <h2 style={{ fontSize: 14, color: '#555', margin: '16px 0 8px' }}>{title}</h2>
      {children}
    </div>
  )
}

function Row({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ padding: '8px 0', borderBottom: '.5px solid #eee' }}>{children}</div>
  )
}
