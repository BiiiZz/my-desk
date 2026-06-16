// 自制 SVG 图标（不含苹果 IP）。供桌面/Finder/Dock 复用。
import type { CSSProperties } from 'react'

type IconProps = { size?: number; style?: CSSProperties }

// 文件夹
export const FolderIcon = ({ size = 58, style }: IconProps) => (
  <svg viewBox="0 0 60 50" width={size} height={(size * 50) / 60} style={style}>
    <defs>
      <linearGradient id="fg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#7ec8f7" />
        <stop offset="1" stopColor="#3aa3ef" />
      </linearGradient>
      <linearGradient id="fb" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#bfe4fb" />
        <stop offset="1" stopColor="#7ec3f3" />
      </linearGradient>
    </defs>
    <path
      d="M4 11a5 5 0 0 1 5-5h12.2a4 4 0 0 1 2.9 1.25l3 3.1a3 3 0 0 0 2.16.9H51a5 5 0 0 1 5 5v6H4z"
      fill="url(#fb)"
    />
    <path
      d="M4 16.5a4 4 0 0 1 4-4h44a4 4 0 0 1 4 4V42a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z"
      fill="url(#fg)"
    />
    <path
      d="M4 16.5a4 4 0 0 1 4-4h44a4 4 0 0 1 4 4v1.5H4z"
      fill="#fff"
      opacity=".28"
    />
  </svg>
)

// 文档
export const DocIcon = ({ size = 40, style }: IconProps) => (
  <svg viewBox="0 0 40 50" width={size} height={(size * 50) / 40} style={style}>
    <path
      d="M6 2h20l10 10v34a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z"
      fill="#fff"
      stroke="#dcdcdc"
    />
    <path d="M26 2l10 10H28a2 2 0 0 1-2-2z" fill="#eaeaea" />
    <g stroke="#cfcfcf" strokeWidth="1.5">
      <line x1="10" y1="21" x2="30" y2="21" />
      <line x1="10" y1="27" x2="30" y2="27" />
      <line x1="10" y1="33" x2="24" y2="33" />
    </g>
  </svg>
)

// PDF
export const PdfIcon = ({ size = 40, style }: IconProps) => (
  <svg viewBox="0 0 40 50" width={size} height={(size * 50) / 40} style={style}>
    <path
      d="M6 2h20l10 10v34a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z"
      fill="#fff"
      stroke="#dcdcdc"
    />
    <path d="M26 2l10 10H28a2 2 0 0 1-2-2z" fill="#eaeaea" />
    <rect x="3" y="29" width="27" height="13" rx="2" fill="#e3413b" />
    <text
      x="16.5"
      y="39"
      fontSize="8"
      fontWeight="700"
      fill="#fff"
      textAnchor="middle"
      fontFamily="Arial"
    >
      PDF
    </text>
  </svg>
)

// 外链快捷方式
export const LinkIcon = ({ size = 46, style }: IconProps) => (
  <svg viewBox="0 0 48 48" width={size} height={size} style={style}>
    <rect x="3" y="3" width="42" height="42" rx="10" fill="#4a90e2" />
    <path d="M24 13l-2 2 4 4-8 8 2 2 8-8 4 4 2-2z" fill="#fff" opacity=".92" />
    <circle cx="33" cy="15" r="2.2" fill="#fff" />
  </svg>
)

// 桌面图标按 kind 取图
export function DesktopGlyph({
  kind,
  size,
}: {
  kind: 'folder' | 'note' | 'pdf' | 'link' | 'daily'
  size?: number
}) {
  if (kind === 'folder' || kind === 'daily') return <FolderIcon size={size} />
  if (kind === 'pdf') return <PdfIcon size={size} />
  if (kind === 'link') return <LinkIcon size={size} />
  return <DocIcon size={size} />
}

// ===== Dock 内的字形（30x30，白色描边/填充，配渐变底） =====
export const DOCK_GLYPHS: Record<string, JSX.Element> = {
  finder: (
    <svg viewBox="0 0 30 30" fill="#fff">
      <path d="M15 4l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" opacity=".95" />
    </svg>
  ),
  daily: (
    <svg viewBox="0 0 30 30" fill="none" stroke="#fff" strokeWidth="2.2">
      <rect x="6" y="5" width="18" height="20" rx="2.5" />
      <path d="M10 10h10M10 14h10M10 18h6" strokeLinecap="round" />
    </svg>
  ),
  pdf: (
    <svg viewBox="0 0 30 30" fill="none" stroke="#fff" strokeWidth="2.2">
      <path d="M9 4h8l5 5v17H9z" />
      <path d="M17 4v5h5" />
    </svg>
  ),
  gear: (
    <svg viewBox="0 0 30 30" fill="none" stroke="#fff" strokeWidth="2.2">
      <circle cx="15" cy="15" r="4" />
      <path d="M15 4v3M15 23v3M4 15h3M23 15h3M7 7l2 2M21 21l2 2M23 7l-2 2M9 21l-2 2" />
    </svg>
  ),
  trash: (
    <svg viewBox="0 0 30 30" fill="none" stroke="#6b6b70" strokeWidth="1.8">
      <path d="M7 9h16l-1.3 15.6a2 2 0 0 1-2 1.8H10.3a2 2 0 0 1-2-1.8zM11 9V6.5A2 2 0 0 1 13 4.5h4a2 2 0 0 1 2 2V9M5 9h20" />
    </svg>
  ),
}

// ===== 红绿灯字形（hover 显示） =====
export const TRAFFIC_GLYPHS = {
  close: (
    <svg viewBox="0 0 10 10">
      <path
        d="M2.7 2.7 7.3 7.3M7.3 2.7 2.7 7.3"
        stroke="#7c0402"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </svg>
  ),
  min: (
    <svg viewBox="0 0 10 10">
      <path d="M2 5H8" stroke="#995700" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  ),
  zoom: (
    <svg viewBox="0 0 10 10">
      <path d="M2.5 2.5H6L2.5 6Z" fill="#006500" />
      <path d="M7.5 7.5H4L7.5 4Z" fill="#006500" />
    </svg>
  ),
}
