import type { AcademicItem } from '../types/models'

export type DashboardBucket = 'overdue' | 'today' | 'this_week' | 'later' | 'no_date'

function startOfDay(d: Date): Date {
  const x = new Date(d)
  x.setHours(0, 0, 0, 0)
  return x
}

function endOfWeek(d: Date): Date {
  const start = startOfDay(d)
  const day = start.getDay()
  const diffToSunday = day === 0 ? 0 : 7 - day
  const end = new Date(start)
  end.setDate(start.getDate() + diffToSunday)
  end.setHours(23, 59, 59, 999)
  return end
}

export function dashboardBucket(item: AcademicItem, now: Date = new Date()): DashboardBucket {
  if (!item.dueAt) return 'no_date'
  const due = new Date(item.dueAt)
  if (Number.isNaN(due.getTime())) return 'no_date'

  const todayStart = startOfDay(now)
  const todayEnd = new Date(todayStart)
  todayEnd.setHours(23, 59, 59, 999)

  if (due < todayStart) return 'overdue'
  if (due >= todayStart && due <= todayEnd) return 'today'

  const weekEnd = endOfWeek(now)
  if (due > todayEnd && due <= weekEnd) return 'this_week'
  return 'later'
}

export function groupDashboardItems(
  items: AcademicItem[],
  now: Date = new Date(),
): Record<DashboardBucket, AcademicItem[]> {
  const buckets: Record<DashboardBucket, AcademicItem[]> = {
    overdue: [],
    today: [],
    this_week: [],
    later: [],
    no_date: [],
  }
  for (const item of items) {
    buckets[dashboardBucket(item, now)].push(item)
  }
  const sortByDue = (a: AcademicItem, b: AcademicItem) => {
    if (!a.dueAt && !b.dueAt) return 0
    if (!a.dueAt) return 1
    if (!b.dueAt) return -1
    return new Date(a.dueAt).getTime() - new Date(b.dueAt).getTime()
  }
  for (const k of Object.keys(buckets) as DashboardBucket[]) {
    buckets[k].sort(sortByDue)
  }
  return buckets
}

export function weekKeyFromLabel(weekLabel: string | null, dueAt: string | null): string {
  if (weekLabel && weekLabel.trim()) return weekLabel.trim()
  if (!dueAt) return 'Unscheduled'
  const d = new Date(dueAt)
  if (Number.isNaN(d.getTime())) return 'Unscheduled'
  const y = d.getFullYear()
  const oneJan = new Date(y, 0, 1)
  const week = Math.ceil(((d.getTime() - oneJan.getTime()) / 86_400_000 + oneJan.getDay() + 1) / 7)
  return `Week ${week}, ${y}`
}

export function groupItemsByWeek(items: AcademicItem[]): Map<string, AcademicItem[]> {
  const map = new Map<string, AcademicItem[]>()
  for (const item of items) {
    const key = weekKeyFromLabel(item.weekLabel, item.dueAt)
    const list = map.get(key) ?? []
    list.push(item)
    map.set(key, list)
  }
  const sortedKeys = [...map.keys()].sort((a, b) => {
    const da = map.get(a)?.[0]
    const db = map.get(b)?.[0]
    const ta = da?.dueAt ? new Date(da.dueAt).getTime() : Infinity
    const tb = db?.dueAt ? new Date(db.dueAt).getTime() : Infinity
    return ta - tb
  })
  const ordered = new Map<string, AcademicItem[]>()
  for (const k of sortedKeys) {
    const list = map.get(k) ?? []
    ordered.set(k, list)
  }
  return ordered
}
