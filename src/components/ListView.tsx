import {
  CATEGORY_LABELS,
  QUARTER_LABELS,
  STATUS_LABELS,
} from '../lib/labels'
import type { RoadmapItem } from '../types'

interface Props {
  items: RoadmapItem[]
  onEdit: (item: RoadmapItem) => void
}

export function ListView({ items, onEdit }: Props) {
  const sorted = [...items].sort((a, b) => {
    const p = a.priority.localeCompare(b.priority)
    if (p !== 0) return p
    return a.title.localeCompare(b.title)
  })

  return (
    <div className="table-wrap">
      <table className="roadmap-table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Status</th>
            <th>Category</th>
            <th>Priority</th>
            <th>Quarter</th>
            <th>Owner</th>
            <th>Effort</th>
          </tr>
        </thead>
        <tbody>
          {sorted.map((item) => (
            <tr key={item.id} onClick={() => onEdit(item)} className="clickable-row">
              <td>
                <strong>{item.title}</strong>
                <span className="row-sub">{item.description}</span>
              </td>
              <td>
                <span className={`pill pill--${item.status}`}>
                  {STATUS_LABELS[item.status]}
                </span>
              </td>
              <td>{CATEGORY_LABELS[item.category]}</td>
              <td>
                <span className={`badge badge--${item.priority}`}>
                  {item.priority.toUpperCase()}
                </span>
              </td>
              <td>{QUARTER_LABELS[item.quarter]}</td>
              <td>{item.owner || '—'}</td>
              <td>{item.effort.toUpperCase()}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {sorted.length === 0 && <p className="empty-hint">No items match your filters.</p>}
    </div>
  )
}
