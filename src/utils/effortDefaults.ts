import type { ItemType } from '../types/models'

const DEFAULTS: Record<ItemType, number> = {
  reading: 1,
  discussion: 2,
  quiz: 2,
  reflection: 2,
  assignment: 3,
  project_deliverable: 4,
  presentation: 4,
  exam: 3,
  other: 2,
}

export function effortForType(type: ItemType): number {
  return DEFAULTS[type] ?? 2
}
