import type { CongestionDay } from './scheduleCongestion'

/**
 * Combined load score in [0, 1] from normalized effort and deadline count (equal weight).
 */
export function congestionScore(
  day: Pick<CongestionDay, 'effort' | 'count'>,
  maxEffort: number,
  maxCount: number,
): number {
  if (day.effort === 0 && day.count === 0) return 0
  const e = maxEffort > 0 ? day.effort / maxEffort : 0
  const c = maxCount > 0 ? day.count / maxCount : 0
  return Math.min(1, 0.5 * e + 0.5 * c)
}

/** Green (low load) → amber → red (high load). `score` in [0, 1]. */
export function congestionGradient(score: number): { from: string; to: string } {
  const s = Math.min(1, Math.max(0, score))
  // Hue: ~142 (green) down toward 0 (red)
  const hue = 142 * (1 - s)
  const sat = 52 + s * 28
  const lightFrom = 48 - s * 12
  const lightTo = 38 - s * 10
  const from = `hsl(${hue} ${sat}% ${lightFrom}%)`
  const to = `hsl(${Math.max(0, hue - 8)} ${Math.min(95, sat + 5)}% ${lightTo}%)`
  return { from, to }
}
