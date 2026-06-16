// 左上角日历组件（当月，今天高亮）
const WD = ['日', '一', '二', '三', '四', '五', '六']

export default function CalendarWidget() {
  const now = new Date()
  const y = now.getFullYear()
  const m = now.getMonth()
  const today = now.getDate()
  const first = new Date(y, m, 1).getDay()
  const days = new Date(y, m + 1, 0).getDate()

  const cells: (number | null)[] = []
  for (let i = 0; i < first; i++) cells.push(null)
  for (let d = 1; d <= days; d++) cells.push(d)

  return (
    <div
      style={{
        background: 'rgba(255,255,255,.92)',
        borderRadius: 20,
        boxShadow: '0 8px 30px rgba(0,0,0,.22)',
        backdropFilter: 'blur(8px)',
        padding: '12px 14px 14px',
      }}
    >
      <div className="flex items-baseline gap-2 pb-2">
        <span style={{ color: '#ff3b30', fontSize: 16, fontWeight: 700 }}>
          {m + 1}月
        </span>
        <span
          style={{
            color: '#999',
            fontSize: 12,
            borderLeft: '1px solid #ddd',
            paddingLeft: 8,
          }}
        >
          {y}
        </span>
      </div>
      <div className="grid text-center" style={{ gridTemplateColumns: 'repeat(7,1fr)' }}>
        {WD.map((w) => (
          <div key={w} style={{ fontSize: 11, color: '#b0b0b0', padding: '2px 0' }}>
            {w}
          </div>
        ))}
        {cells.map((d, i) => (
          <div
            key={i}
            className="mx-auto flex items-center justify-center"
            style={{
              fontSize: 12,
              width: 24,
              height: 24,
              borderRadius: '50%',
              margin: '1px auto',
              color: d === today ? '#fff' : '#444',
              background: d === today ? '#ff3b30' : undefined,
              fontWeight: d === today ? 600 : 400,
            }}
          >
            {d ?? ''}
          </div>
        ))}
      </div>
    </div>
  )
}
