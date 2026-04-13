import type { AcademicItem, ItemType } from '../types/models'

export interface DashboardFilters {
  courseIds: string[]
  types: ItemType[]
}

export function filterDashboardItems(
  items: AcademicItem[],
  filters: DashboardFilters,
): AcademicItem[] {
  return items.filter((i) => {
    if (filters.courseIds.length && !filters.courseIds.includes(i.courseId)) return false
    if (filters.types.length && !filters.types.includes(i.type)) return false
    return true
  })
}
