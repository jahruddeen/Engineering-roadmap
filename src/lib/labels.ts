import type {
  Effort,
  ItemCategory,
  ItemStatus,
  Priority,
  Quarter,
} from '../types'

export const STATUS_LABELS: Record<ItemStatus, string> = {
  backlog: 'Backlog',
  planned: 'Planned',
  in_progress: 'In progress',
  in_review: 'In review',
  done: 'Done',
}

export const STATUS_ORDER: ItemStatus[] = [
  'backlog',
  'planned',
  'in_progress',
  'in_review',
  'done',
]

export const CATEGORY_LABELS: Record<ItemCategory, string> = {
  infrastructure: 'Infrastructure',
  tech_debt: 'Tech debt',
  security: 'Security',
  performance: 'Performance',
  reliability: 'Reliability',
  developer_experience: 'Developer experience',
}

export const PRIORITY_LABELS: Record<Priority, string> = {
  p0: 'P0 — Critical',
  p1: 'P1 — High',
  p2: 'P2 — Medium',
  p3: 'P3 — Low',
}

export const EFFORT_LABELS: Record<Effort, string> = {
  xs: 'XS',
  s: 'S',
  m: 'M',
  l: 'L',
  xl: 'XL',
}

export const QUARTER_LABELS: Record<Quarter, string> = {
  '2026-Q1': '2026 Q1',
  '2026-Q2': '2026 Q2',
  '2026-Q3': '2026 Q3',
  '2026-Q4': '2026 Q4',
  unscheduled: 'Unscheduled',
}

export const QUARTER_ORDER: Quarter[] = [
  '2026-Q1',
  '2026-Q2',
  '2026-Q3',
  '2026-Q4',
  'unscheduled',
]
