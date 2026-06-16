import { useWindows } from '../../store/windows'
import Window from './Window'
import Finder from '../apps/Finder'
import NoteReader from '../apps/NoteReader'
import DailyPulse from '../apps/DailyPulse'
import PdfViewer from '../apps/PdfViewer'
import type { WindowState } from '../../types'

function renderContent(win: WindowState) {
  switch (win.type) {
    case 'finder':
      return <Finder folderId={win.payload?.folderId} />
    case 'note':
      return (
        <NoteReader
          file={win.payload?.noteFile}
          title={win.payload?.noteTitle}
        />
      )
    case 'daily':
      return <DailyPulse />
    case 'pdf':
      return <PdfViewer file={win.payload?.pdfFile} />
  }
}

export default function WindowManager() {
  const windows = useWindows((s) => s.windows)
  return (
    <>
      {windows.map((win) => (
        <Window key={win.id} win={win}>
          {renderContent(win)}
        </Window>
      ))}
    </>
  )
}
