import type { CSSProperties } from 'react'
import { SITE } from '../config/site'

// 有壁纸图就用图，否则用渐变兜底
export function wallpaperStyle(): CSSProperties {
  if (SITE.wallpaper) {
    return {
      backgroundImage: `url(${SITE.wallpaper})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
    }
  }
  return { background: 'var(--wallpaper-fallback)' }
}
