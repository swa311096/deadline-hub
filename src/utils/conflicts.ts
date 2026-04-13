import type { AcademicItem } from '../types/models'

export function normalizeTitle(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function dateKey(iso: string | null): string | null {
  if (!iso) return null
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return null
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

/**
 * Marks items whose normalized title matches another item's but due dates differ.
 */
export function applyConflictFlags(items: AcademicItem[]): AcademicItem[] {
  const byKey = new Map<string, AcademicItem[]>()

  for (const item of items) {
    const key = normalizeTitle(item.title)
    if (!key) continue
    const list = byKey.get(key) ?? []
    list.push(item)
    byKey.set(key, list)
  }

  const conflictIds = new Set<string>()

  for (const group of byKey.values()) {
    if (group.length < 2) continue
    const dates = new Set<string>()
    for (const g of group) {
      const dk = dateKey(g.dueAt)
      if (dk) dates.add(dk)
    }
    if (dates.size > 1) {
      for (const g of group) conflictIds.add(g.id)
    }
  }

  return items.map((i) =>
    conflictIds.has(i.id) ? { ...i, isConflict: true } : { ...i, isConflict: false },
  )
}
