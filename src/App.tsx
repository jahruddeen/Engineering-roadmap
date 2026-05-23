import { useRef, useState } from 'react'
import { FiltersBar } from './components/FiltersBar'
import { ItemModal } from './components/ItemModal'
import { KanbanView } from './components/KanbanView'
import { ListView } from './components/ListView'
import { TimelineView } from './components/TimelineView'
import { useRoadmap } from './hooks/useRoadmap'
import { downloadFile, toMarkdown } from './lib/export'
import type { RoadmapItem, ViewMode } from './types'
import './App.css'

function App() {
  const {
    items,
    filtered,
    filters,
    setFilters,
    upsert,
    remove,
    setStatus,
    resetToSeed,
    importJson,
  } = useRoadmap()

  const [view, setView] = useState<ViewMode>('kanban')
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const saved = localStorage.getItem('roadmap-theme')
    if (saved === 'light' || saved === 'dark') return saved
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
  })
  const [editing, setEditing] = useState<RoadmapItem | null>(null)
  const [modalOpen, setModalOpen] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)

  const toggleTheme = () => {
    setTheme((t) => {
      const next = t === 'dark' ? 'light' : 'dark'
      localStorage.setItem('roadmap-theme', next)
      return next
    })
  }

  const openNew = () => {
    setEditing(null)
    setModalOpen(true)
  }

  const openEdit = (item: RoadmapItem) => {
    setEditing(item)
    setModalOpen(true)
  }

  const handleImport = (file: File) => {
    const reader = new FileReader()
    reader.onload = () => {
      try {
        importJson(String(reader.result))
      } catch {
        alert('Invalid JSON file')
      }
    }
    reader.readAsText(file)
  }

  return (
    <div className="app" data-theme={theme}>
      <header className="app-header">
        <div className="app-header__brand">
          <span className="logo-mark" aria-hidden />
          <div>
            <h1>Engineering roadmap</h1>
            <p>Tech debt, reliability, and platform milestones</p>
          </div>
        </div>
        <div className="app-header__actions">
          <div className="view-tabs" role="tablist" aria-label="View mode">
            {(['kanban', 'list', 'timeline'] as const).map((v) => (
              <button
                key={v}
                type="button"
                role="tab"
                aria-selected={view === v}
                className={view === v ? 'active' : ''}
                onClick={() => setView(v)}
              >
                {v.charAt(0).toUpperCase() + v.slice(1)}
              </button>
            ))}
          </div>
          <button type="button" className="btn btn--ghost" onClick={toggleTheme}>
            {theme === 'dark' ? 'Light' : 'Dark'}
          </button>
          <button type="button" className="btn btn--ghost" onClick={openNew}>
            + Add
          </button>
          <button
            type="button"
            className="btn btn--ghost"
            onClick={() =>
              downloadFile(
                'engineering-roadmap.json',
                JSON.stringify(items, null, 2),
                'application/json',
              )
            }
          >
            Export JSON
          </button>
          <button
            type="button"
            className="btn btn--ghost"
            onClick={() =>
              downloadFile('engineering-roadmap.md', toMarkdown(items), 'text/markdown')
            }
          >
            Export MD
          </button>
          <button
            type="button"
            className="btn btn--ghost"
            onClick={() => fileRef.current?.click()}
          >
            Import
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json"
            hidden
            onChange={(e) => {
              const file = e.target.files?.[0]
              if (file) handleImport(file)
              e.target.value = ''
            }}
          />
          <button type="button" className="btn btn--ghost" onClick={resetToSeed}>
            Reset demo
          </button>
        </div>
      </header>

      <FiltersBar
        filters={filters}
        onChange={(patch) => setFilters((f) => ({ ...f, ...patch }))}
        total={items.length}
        shown={filtered.length}
      />

      <main className="app-main">
        {view === 'kanban' && (
          <KanbanView items={filtered} onEdit={openEdit} onStatusChange={setStatus} />
        )}
        {view === 'list' && <ListView items={filtered} onEdit={openEdit} />}
        {view === 'timeline' && <TimelineView items={filtered} onEdit={openEdit} />}
      </main>

      <ItemModal
        item={editing}
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={upsert}
        onDelete={remove}
      />
    </div>
  )
}

export default App
