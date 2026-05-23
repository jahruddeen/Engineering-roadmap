import { useCallback, useEffect, useMemo, useState } from 'react'
import { SEED_ITEMS } from '../data/seed'
import type { RoadmapFilters, RoadmapItem, ItemStatus } from '../types'

const STORAGE_KEY = 'engineering-roadmap-v1'

function loadItems(): RoadmapItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return SEED_ITEMS
    const parsed = JSON.parse(raw) as RoadmapItem[]
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : SEED_ITEMS
  } catch {
    return SEED_ITEMS
  }
}

function persist(items: RoadmapItem[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
}

export function useRoadmap() {
  const [items, setItems] = useState<RoadmapItem[]>(loadItems)
  const [filters, setFilters] = useState<RoadmapFilters>({
    search: '',
    status: 'all',
    category: 'all',
    priority: 'all',
    quarter: 'all',
  })

  useEffect(() => {
    persist(items)
  }, [items])

  const filtered = useMemo(() => {
    const q = filters.search.trim().toLowerCase()
    return items.filter((item) => {
      if (filters.status !== 'all' && item.status !== filters.status) return false
      if (filters.category !== 'all' && item.category !== filters.category) return false
      if (filters.priority !== 'all' && item.priority !== filters.priority) return false
      if (filters.quarter !== 'all' && item.quarter !== filters.quarter) return false
      if (!q) return true
      const haystack = [
        item.title,
        item.description,
        item.owner,
        item.dependencies,
        item.tags.join(' '),
      ]
        .join(' ')
        .toLowerCase()
      return haystack.includes(q)
    })
  }, [items, filters])

  const upsert = useCallback((item: RoadmapItem) => {
    setItems((prev) => {
      const idx = prev.findIndex((i) => i.id === item.id)
      if (idx === -1) return [...prev, item]
      const next = [...prev]
      next[idx] = item
      return next
    })
  }, [])

  const remove = useCallback((id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id))
  }, [])

  const setStatus = useCallback((id: string, status: ItemStatus) => {
    setItems((prev) =>
      prev.map((i) =>
        i.id === id ? { ...i, status, updatedAt: new Date().toISOString() } : i,
      ),
    )
  }, [])

  const resetToSeed = useCallback(() => {
    setItems(SEED_ITEMS.map((i) => ({ ...i, updatedAt: new Date().toISOString() })))
  }, [])

  const importJson = useCallback((json: string) => {
    const parsed = JSON.parse(json) as RoadmapItem[]
    if (!Array.isArray(parsed)) throw new Error('Expected an array of items')
    setItems(parsed)
  }, [])

  return {
    items,
    filtered,
    filters,
    setFilters,
    upsert,
    remove,
    setStatus,
    resetToSeed,
    importJson,
    setItems,
  }
}
