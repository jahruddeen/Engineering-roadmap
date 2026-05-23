import { useEffect, useState, type FormEvent } from 'react'
import type {
  Effort,
  ItemCategory,
  ItemStatus,
  Priority,
  Quarter,
  RoadmapItem,
} from '../types'
import {
  CATEGORY_LABELS,
  EFFORT_LABELS,
  PRIORITY_LABELS,
  QUARTER_LABELS,
  STATUS_LABELS,
} from '../lib/labels'

interface Props {
  item: RoadmapItem | null
  open: boolean
  onClose: () => void
  onSave: (item: RoadmapItem) => void
  onDelete: (id: string) => void
}

const emptyItem = (): RoadmapItem => ({
  id: crypto.randomUUID(),
  title: '',
  description: '',
  status: 'backlog',
  category: 'tech_debt',
  priority: 'p2',
  effort: 'm',
  quarter: 'unscheduled',
  owner: '',
  dependencies: '',
  tags: [],
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
})

export function ItemModal({ item, open, onClose, onSave, onDelete }: Props) {
  const [draft, setDraft] = useState<RoadmapItem>(emptyItem())
  const isNew = item === null

  useEffect(() => {
    if (open) setDraft(item ? { ...item } : emptyItem())
  }, [open, item])

  if (!open) return null

  const update = <K extends keyof RoadmapItem>(key: K, value: RoadmapItem[K]) => {
    setDraft((d) => ({ ...d, [key]: value, updatedAt: new Date().toISOString() }))
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!draft.title.trim()) return
    const tags = draft.tags.length
      ? draft.tags
      : []
    onSave({
      ...draft,
      title: draft.title.trim(),
      tags,
    })
    onClose()
  }

  return (
    <div className="modal-backdrop" onClick={onClose} role="presentation">
      <dialog
        className="modal"
        open
        onClick={(e) => e.stopPropagation()}
        aria-labelledby="modal-title"
      >
        <form onSubmit={handleSubmit}>
          <header className="modal__header">
            <h2 id="modal-title">{isNew ? 'New initiative' : 'Edit initiative'}</h2>
            <button type="button" className="icon-btn" onClick={onClose} aria-label="Close">
              ×
            </button>
          </header>

          <div className="modal__body">
            <label>
              Title
              <input
                required
                value={draft.title}
                onChange={(e) => update('title', e.target.value)}
                placeholder="e.g. Upgrade observability stack"
              />
            </label>

            <label>
              Description
              <textarea
                rows={3}
                value={draft.description}
                onChange={(e) => update('description', e.target.value)}
              />
            </label>

            <div className="form-grid">
              <label>
                Status
                <select
                  value={draft.status}
                  onChange={(e) => update('status', e.target.value as ItemStatus)}
                >
                  {Object.entries(STATUS_LABELS).map(([k, v]) => (
                    <option key={k} value={k}>
                      {v}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Category
                <select
                  value={draft.category}
                  onChange={(e) => update('category', e.target.value as ItemCategory)}
                >
                  {Object.entries(CATEGORY_LABELS).map(([k, v]) => (
                    <option key={k} value={k}>
                      {v}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Priority
                <select
                  value={draft.priority}
                  onChange={(e) => update('priority', e.target.value as Priority)}
                >
                  {Object.entries(PRIORITY_LABELS).map(([k, v]) => (
                    <option key={k} value={k}>
                      {v}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Effort
                <select
                  value={draft.effort}
                  onChange={(e) => update('effort', e.target.value as Effort)}
                >
                  {Object.entries(EFFORT_LABELS).map(([k, v]) => (
                    <option key={k} value={k}>
                      {v}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Target quarter
                <select
                  value={draft.quarter}
                  onChange={(e) => update('quarter', e.target.value as Quarter)}
                >
                  {Object.entries(QUARTER_LABELS).map(([k, v]) => (
                    <option key={k} value={k}>
                      {v}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Owner / team
                <input
                  value={draft.owner}
                  onChange={(e) => update('owner', e.target.value)}
                  placeholder="Platform, SRE, …"
                />
              </label>
            </div>

            <label>
              Dependencies
              <input
                value={draft.dependencies}
                onChange={(e) => update('dependencies', e.target.value)}
                placeholder="Other initiatives or systems"
              />
            </label>

            <label>
              Tags (comma-separated)
              <input
                value={draft.tags.join(', ')}
                onChange={(e) =>
                  update(
                    'tags',
                    e.target.value
                      .split(',')
                      .map((t) => t.trim())
                      .filter(Boolean),
                  )
                }
                placeholder="ci, k8s, migration"
              />
            </label>
          </div>

          <footer className="modal__footer">
            {!isNew && (
              <button
                type="button"
                className="btn btn--danger"
                onClick={() => {
                  onDelete(draft.id)
                  onClose()
                }}
              >
                Delete
              </button>
            )}
            <div className="modal__footer-right">
              <button type="button" className="btn btn--ghost" onClick={onClose}>
                Cancel
              </button>
              <button type="submit" className="btn btn--primary">
                Save
              </button>
            </div>
          </footer>
        </form>
      </dialog>
    </div>
  )
}
