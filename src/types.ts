export type ItemStatus =
  | 'backlog'
  | 'planned'
  | 'in_progress'
  | 'in_review'
  | 'done'

export type ItemCategory =
  | 'infrastructure'
  | 'tech_debt'
  | 'security'
  | 'performance'
  | 'reliability'
  | 'developer_experience'

export type Priority = 'p0' | 'p1' | 'p2' | 'p3'

export type Effort = 'xs' | 's' | 'm' | 'l' | 'xl'

export type Quarter = '2026-Q1' | '2026-Q2' | '2026-Q3' | '2026-Q4' | 'unscheduled'

export type ViewMode = 'kanban' | 'list' | 'timeline'

export interface RoadmapItem {
  id: string
  title: string
  description: string
  status: ItemStatus
  category: ItemCategory
  priority: Priority
  effort: Effort
  quarter: Quarter
  owner: string
  dependencies: string
  tags: string[]
  createdAt: string
  updatedAt: string
}

export interface RoadmapFilters {
  search: string
  status: ItemStatus | 'all'
  category: ItemCategory | 'all'
  priority: Priority | 'all'
  quarter: Quarter | 'all'
}
