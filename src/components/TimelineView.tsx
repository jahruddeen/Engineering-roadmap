import { ItemCard } from './ItemCard'
import { QUARTER_LABELS, QUARTER_ORDER } from '../lib/labels'
import type { RoadmapItem } from '../types'

interface Props {
  items: RoadmapItem[]
  onEdit: (item: RoadmapItem) => void
}

export function TimelineView({ items, onEdit }: Props) {
  return (
    <div className="timeline" role="region" aria-label="Quarter timeline">
      {QUARTER_ORDER.map((quarter) => {
        const quarterItems = items.filter((i) => i.quarter === quarter)
        return (
          <section key={quarter} className="timeline__lane">
            <header className="timeline__header">
              <h2>{QUARTER_LABELS[quarter]}</h2>
              <span className="count">{quarterItems.length}</span>
            </header>
            <div className="timeline__grid">
              {quarterItems.map((item) => (
                <ItemCard key={item.id} item={item} onEdit={onEdit} />
              ))}
              {quarterItems.length === 0 && (
                <p className="empty-hint">Nothing scheduled</p>
              )}
            </div>
          </section>
        )
      })}
    </div>
  )
}
