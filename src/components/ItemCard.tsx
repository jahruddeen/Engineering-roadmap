import {
  CATEGORY_LABELS,
  EFFORT_LABELS,
  PRIORITY_LABELS,
} from '../lib/labels'
import type { RoadmapItem } from '../types'

interface Props {
  item: RoadmapItem
  onEdit: (item: RoadmapItem) => void
  draggable?: boolean
}

export function ItemCard({ item, onEdit, draggable = false }: Props) {
  return (
    <article
      className={`item-card priority-${item.priority}`}
      draggable={draggable}
      onDragStart={(e) => {
        e.dataTransfer.setData('text/plain', item.id)
        e.dataTransfer.effectAllowed = 'move'
      }}
      onClick={() => onEdit(item)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onEdit(item)
        }
      }}
    >
      <header className="item-card__head">
        <span className={`badge badge--${item.priority}`}>{item.priority.toUpperCase()}</span>
        <span className="badge badge--muted">{EFFORT_LABELS[item.effort]}</span>
      </header>
      <h3 className="item-card__title">{item.title}</h3>
      <p className="item-card__desc">{item.description}</p>
      <footer className="item-card__foot">
        <span>{CATEGORY_LABELS[item.category]}</span>
        {item.owner && <span>{item.owner}</span>}
      </footer>
      {item.tags.length > 0 && (
        <ul className="tag-list" aria-label="Tags">
          {item.tags.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      )}
      <span className="sr-only">{PRIORITY_LABELS[item.priority]}</span>
    </article>
  )
}
