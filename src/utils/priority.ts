import type { AcademicItem } from '../types/models'

/**
 * Higher score = higher priority (more urgent / important).
 * Overdue wins; sooner due dates beat later; more effort adds weight;
 * official (non-inferred) items get a boost over inferred ones.
 */
export function computePriorityScore(item: AcademicItem, now: Date = new Date()): number {
  if (!item.dueAt) {
    let s = 100
    s += item.effortEstimate * 40
    if (!item.isInferred) s += 300
    return s
  }

  const due = new Date(item.dueAt)
  const ms = due.getTime() - now.getTime()
  const days = ms / 86_400_000

  let base: number
  if (days < 0) {
    base = 1_000_000 + Math.min(500_000, Math.abs(days) * 25_000)
  } else {
    base = 900_000 - Math.min(850_000, days * 12_000)
  }

  base += item.effortEstimate * 80
  if (!item.isInferred) base += 2_000

  return Math.round(base * 100) / 100
}

export function plannerRankScore(item: AcademicItem, now: Date = new Date()): number {
  const urgency = computePriorityScore(item, now)
  return urgency + item.effortEstimate * 20
}
