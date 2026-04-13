import type { AcademicItem } from '../types/models'
import { plannerRankScore } from './priority'

export function weekWorkloadScore(items: AcademicItem[], now: Date = new Date()): number {
  let sum = 0
  for (const i of items) {
    let w = i.effortEstimate * 10
    if (i.dueAt) {
      const due = new Date(i.dueAt)
      const days = (due.getTime() - now.getTime()) / 86_400_000
      if (days < 0) w += 25
      else if (days < 2) w += 15
      else if (days < 7) w += 8
    }
    if (i.isConflict) w += 12
    sum += w
  }
  return Math.round(sum * 10) / 10
}

export function rankItemsForPlanner(items: AcademicItem[], now: Date = new Date()): AcademicItem[] {
  return [...items].sort((a, b) => plannerRankScore(b, now) - plannerRankScore(a, now))
}

export function busiestWeekKey(weeks: Map<string, AcademicItem[]>, now: Date = new Date()): string | null {
  let best: string | null = null
  let bestScore = -Infinity
  for (const [key, list] of weeks) {
    const s = weekWorkloadScore(list, now)
    if (s > bestScore) {
      bestScore = s
      best = key
    }
  }
  return best
}
