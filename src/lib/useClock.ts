import { useEffect, useState } from 'react'

const WD = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']

export interface ClockParts {
  // 登录页大时钟 9:41
  time: string
  // 登录页日期 6月16日 周二
  date: string
  // 菜单栏 6月16日 周二 下午3:24
  menubar: string
}

function compute(): ClockParts {
  const n = new Date()
  const h = n.getHours()
  const mm = String(n.getMinutes()).padStart(2, '0')
  const ampm = h < 12 ? '上午' : '下午'
  const h12 = h % 12 || 12
  const md = `${n.getMonth() + 1}月${n.getDate()}日 ${WD[n.getDay()]}`
  return {
    time: `${h12}:${mm}`,
    date: md,
    menubar: `${md} ${ampm}${h12}:${mm}`,
  }
}

// 每秒更新的时钟
export function useClock(): ClockParts {
  const [parts, setParts] = useState<ClockParts>(compute)
  useEffect(() => {
    const t = setInterval(() => setParts(compute()), 1000)
    return () => clearInterval(t)
  }, [])
  return parts
}
