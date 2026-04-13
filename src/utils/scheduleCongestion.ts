import type { AcademicItem } from '../types/models'

export interface CongestionDay {
  dateKey: string
  /** e.g. "Mon, Apr 14" for tooltips */
  shortLabel: string
  /** e.g. "4/14" for narrow x-axis */
  compactLabel: string
  count: number
  effort: number
  /** True when this calendar day is before local “today”. */
  isPast: boolean
  /** True when this calendar day is “today”. */
  isToday: boolean
}

function startOfDay(d: Date): Date {
  const x = new Date(d)
  x.setHours(0, 0, 0, 0)
  return x
}

function addDays(d: Date, n: number): Date {
  const x = new Date(d)
  x.setDate(x.getDate() + n)
  return x
}

function dateKeyFromDate(d: Date): string {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

function parseDateKey(key: string): Date {
  const [y, mo, d] = key.split('-').map(Number)
  return new Date(y, mo - 1, d)
}

/**
 * Daily buckets of deadline count and effort for filtered items (respects current filters).
 * Range spans from the earliest relevant due date through the latest, padded to at least ~2 weeks ahead.
 */
export function buildCongestionSeries(
  items: AcademicItem[],
  now: Date = new Date(),
): CongestionDay[] {
  const withDue = items.filter((i) => i.dueAt)
  if (withDue.length === 0) return []

  const todayStart = startOfDay(now)
  const buckets = new Map<string, { count: number; effort: number }>()

  for (const i of withDue) {
    const d = new Date(i.dueAt!)
    if (Number.isNaN(d.getTime())) continue
    const key = dateKeyFromDate(startOfDay(d))
    const cur = buckets.get(key) ?? { count: 0, effort: 0 }
    cur.count += 1
    cur.effort += i.effortEstimate
    buckets.set(key, cur)
  }

  const sortedKeys = [...buckets.keys()].sort()
  let rangeStart = parseDateKey(sortedKeys[0])
  let rangeEnd = parseDateKey(sortedKeys[sortedKeys.length - 1])

  if (rangeStart > todayStart) rangeStart = todayStart
  const minEnd = addDays(todayStart, 13)
  if (rangeEnd < minEnd) rangeEnd = minEnd

  const out: CongestionDay[] = []
  for (let d = new Date(rangeStart); d <= rangeEnd; d = addDays(d, 1)) {
    const key = dateKeyFromDate(d)
    const b = buckets.get(key) ?? { count: 0, effort: 0 }
    const dayStart = startOfDay(d)
    out.push({
      dateKey: key,
      shortLabel: d.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' }),
      compactLabel: `${d.getMonth() + 1}/${d.getDate()}`,
      count: b.count,
      effort: b.effort,
      isPast: dayStart < todayStart,
      isToday: dayStart.getTime() === todayStart.getTime(),
    })
  }
  return out
}

export function maxCongestionEffort(days: CongestionDay[]): number {
  let m = 0
  for (const d of days) m = Math.max(m, d.effort)
  return m || 1
}
