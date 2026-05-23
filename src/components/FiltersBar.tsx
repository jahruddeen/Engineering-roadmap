import type { RoadmapFilters } from '../types'
import {
  CATEGORY_LABELS,
  PRIORITY_LABELS,
  QUARTER_LABELS,
  STATUS_LABELS,
} from '../lib/labels'

interface Props {
  filters: RoadmapFilters
  onChange: (patch: Partial<RoadmapFilters>) => void
  total: number
  shown: number
}

export function FiltersBar({ filters, onChange, total, shown }: Props) {
  return (
    <div className="filters">
      <input
        type="search"
        className="search-input"
        placeholder="Search title, owner, tags…"
        value={filters.search}
        onChange={(e) => onChange({ search: e.target.value })}
        aria-label="Search roadmap"
      />

      <select
        value={filters.status}
        onChange={(e) => onChange({ status: e.target.value as RoadmapFilters['status'] })}
        aria-label="Filter by status"
      >
        <option value="all">All statuses</option>
        {Object.entries(STATUS_LABELS).map(([k, v]) => (
          <option key={k} value={k}>
            {v}
          </option>
        ))}
      </select>

      <select
        value={filters.category}
        onChange={(e) => onChange({ category: e.target.value as RoadmapFilters['category'] })}
        aria-label="Filter by category"
      >
        <option value="all">All categories</option>
        {Object.entries(CATEGORY_LABELS).map(([k, v]) => (
          <option key={k} value={k}>
            {v}
          </option>
        ))}
      </select>

      <select
        value={filters.priority}
        onChange={(e) => onChange({ priority: e.target.value as RoadmapFilters['priority'] })}
        aria-label="Filter by priority"
      >
        <option value="all">All priorities</option>
        {Object.entries(PRIORITY_LABELS).map(([k, v]) => (
          <option key={k} value={k}>
            {v}
          </option>
        ))}
      </select>

      <select
        value={filters.quarter}
        onChange={(e) => onChange({ quarter: e.target.value as RoadmapFilters['quarter'] })}
        aria-label="Filter by quarter"
      >
        <option value="all">All quarters</option>
        {Object.entries(QUARTER_LABELS).map(([k, v]) => (
          <option key={k} value={k}>
            {v}
          </option>
        ))}
      </select>

      <span className="filters__meta" aria-live="polite">
        Showing {shown} of {total}
      </span>
    </div>
  )
}
