import { ItemCard } from './ItemCard'
import { STATUS_LABELS, STATUS_ORDER } from '../lib/labels'
import type { ItemStatus, RoadmapItem } from '../types'

interface Props {
  items: RoadmapItem[]
  onEdit: (item: RoadmapItem) => void
  onStatusChange: (id: string, status: ItemStatus) => void
}

export function KanbanView({ items, onEdit, onStatusChange }: Props) {
  return (
    <div className="kanban" role="region" aria-label="Kanban board">
      {STATUS_ORDER.map((status) => {
        const columnItems = items.filter((i) => i.status === status)
        return (
          <section
            key={status}
            className="kanban__column"
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault()
              const id = e.dataTransfer.getData('text/plain')
              if (id) onStatusChange(id, status)
            }}
          >
            <header className="kanban__header">
              <h2>{STATUS_LABELS[status]}</h2>
              <span className="count">{columnItems.length}</span>
            </header>
            <div className="kanban__cards">
              {columnItems.map((item) => (
                <ItemCard key={item.id} item={item} onEdit={onEdit} draggable />
              ))}
              {columnItems.length === 0 && (
                <p className="empty-hint">Drop items here</p>
              )}
            </div>
          </section>
        )
      })}
    </div>
  )
}
