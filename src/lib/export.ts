import {
  CATEGORY_LABELS,
  PRIORITY_LABELS,
  QUARTER_LABELS,
  STATUS_LABELS,
} from './labels'
import type { RoadmapItem } from '../types'

export function toMarkdown(items: RoadmapItem[]): string {
  const lines = ['# Engineering roadmap', '', `_Exported ${new Date().toLocaleString()}_`, '']

  const byQuarter = new Map<string, RoadmapItem[]>()
  for (const item of items) {
    const key = QUARTER_LABELS[item.quarter]
    if (!byQuarter.has(key)) byQuarter.set(key, [])
    byQuarter.get(key)!.push(item)
  }

  for (const [quarter, quarterItems] of byQuarter) {
    lines.push(`## ${quarter}`, '')
    for (const item of quarterItems) {
      lines.push(
        `### ${item.title}`,
        '',
        `- **Status:** ${STATUS_LABELS[item.status]}`,
        `- **Category:** ${CATEGORY_LABELS[item.category]}`,
        `- **Priority:** ${PRIORITY_LABELS[item.priority]}`,
        `- **Owner:** ${item.owner || '—'}`,
        `- **Effort:** ${item.effort.toUpperCase()}`,
        item.dependencies ? `- **Dependencies:** ${item.dependencies}` : '',
        item.tags.length ? `- **Tags:** ${item.tags.join(', ')}` : '',
        '',
        item.description,
        '',
      )
    }
  }

  return lines.filter(Boolean).join('\n')
}

export function downloadFile(filename: string, content: string, mime: string) {
  const blob = new Blob([content], { type: mime })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}
