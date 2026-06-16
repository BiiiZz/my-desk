// PDF 内嵌查看（P0 用 iframe，最稳；P2 可升级 pdf.js）
export default function PdfViewer({ file }: { file?: string }) {
  if (!file) {
    return (
      <div className="flex-1 flex items-center justify-center text-sm text-black/40">
        没有指定 PDF 文件
      </div>
    )
  }
  const url = `${import.meta.env.BASE_URL}pdfs/${file}`
  return (
    <div className="flex-1" style={{ background: '#525659' }}>
      <iframe
        src={url}
        title={file}
        className="w-full h-full"
        style={{ border: 'none' }}
      />
    </div>
  )
}
