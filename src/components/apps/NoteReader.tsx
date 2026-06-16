import { useEffect, useState } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

// 读取 public/notes/<file> 的 Markdown 并渲染
export default function NoteReader({
  file,
  title,
}: {
  file?: string
  title?: string
}) {
  const [text, setText] = useState<string | null>(null)
  const [error, setError] = useState(false)

  useEffect(() => {
    if (!file) return
    setText(null)
    setError(false)
    const url = `${import.meta.env.BASE_URL}notes/${file}`
    fetch(url)
      .then((r) => {
        if (!r.ok) throw new Error(String(r.status))
        return r.text()
      })
      .then(setText)
      .catch(() => setError(true))
  }, [file])

  return (
    <div className="flex w-full h-full" style={{ background: '#fcfcfa' }}>
      <div className="flex-1 overflow-auto" style={{ padding: '28px 34px' }}>
        <div className="markdown-body" style={{ maxWidth: 680, margin: '0 auto' }}>
          {error && (
            <div className="text-sm text-red-600">
              读取失败：找不到 notes/{file}。把 .md 放进 public/notes/ 即可。
            </div>
          )}
          {!error && text === null && (
            <div className="text-sm text-black/40">加载中…</div>
          )}
          {!error && text !== null && (
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {text || `# ${title ?? ''}\n\n（这篇笔记还没有内容）`}
            </ReactMarkdown>
          )}
        </div>
      </div>
    </div>
  )
}
