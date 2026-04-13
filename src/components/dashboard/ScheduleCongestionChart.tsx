import { useMemo } from 'react'
import type { AcademicItem } from '../../types/models'
import { congestionGradient, congestionScore } from '../../utils/congestionColor'
import { buildCongestionSeries, maxCongestionEffort } from '../../utils/scheduleCongestion'

export function ScheduleCongestionChart({ items }: { items: AcademicItem[] }) {
  const series = useMemo(() => buildCongestionSeries(items), [items])
  const maxEffort = useMemo(() => maxCongestionEffort(series), [series])
  const maxCount = useMemo(() => {
    let m = 0
    for (const d of series) m = Math.max(m, d.count)
    return m || 1
  }, [series])

  const peakIdx = useMemo(() => {
    if (series.length === 0) return -1
    let best = 0
    for (let i = 1; i < series.length; i++) {
      if (series[i].effort > series[best].effort) best = i
    }
    return best
  }, [series])

  if (series.length === 0) {
    return (
      <section className="rounded-xl border border-stone-200 bg-white p-5 shadow-sm">
        <h2 className="text-sm font-semibold text-stone-900">Schedule congestion</h2>
        <p className="mt-3 text-sm text-stone-500">
          No dated deadlines in the current filter — adjust filters to see load over time.
        </p>
      </section>
    )
  }

  return (
    <section className="rounded-xl border border-stone-200 bg-white p-5 shadow-sm">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
        <div>
          <h2 className="text-sm font-semibold text-stone-900">Schedule congestion</h2>
          <p className="mt-1 max-w-2xl text-xs text-stone-500">
            Each day uses your <span className="font-medium text-stone-600">current filter</span>. Bar height is
            relative effort; <span className="font-medium text-stone-600">color</span> blends green (lighter load)
            → red (heavier) from both task count and effort. Hover a bar for details.
          </p>
        </div>
        <div className="flex items-center gap-2 text-[11px] text-stone-500">
          <span>Low</span>
          <span
            className="h-2 w-24 rounded-full bg-gradient-to-r from-[hsl(142_52%_48%)] via-[hsl(48_70%_50%)] to-[hsl(0_80%_48%)]"
            aria-hidden
          />
          <span>High</span>
        </div>
      </div>

      {/* pb-24: room for tooltips below bars; overflow-x-auto clips y in some browsers — inner wrapper overflow-visible */}
      <div className="overflow-x-auto overflow-y-visible pb-24 pt-1">
        <div
          className="flex min-h-[200px] min-w-[min(100%,720px)] items-end gap-px overflow-visible sm:gap-0.5"
          role="img"
          aria-label="Deadline load by day. Bar height shows effort; color shows combined load."
        >
          {series.map((day, i) => {
            const h = maxEffort > 0 ? Math.round((day.effort / maxEffort) * 100) : 0
            const isPeak = i === peakIdx && day.effort > 0
            const score = congestionScore(day, maxEffort, maxCount)
            const { from, to } = congestionGradient(score)

            return (
              <div
                key={day.dateKey}
                className={`group relative flex min-w-[22px] flex-1 flex-col items-center justify-end overflow-visible ${
                  day.isToday ? 'rounded-t bg-teal-50/40' : ''
                }`}
              >
                {/* Chart column: bar + tooltip below (avoids clipping at top) */}
                <div className="relative flex h-[140px] w-full flex-col justify-end overflow-visible px-px">
                  <div
                    className={`w-full rounded-t transition ${
                      day.effort === 0
                        ? 'min-h-[2px] bg-stone-200'
                        : day.isPast
                          ? 'opacity-80 ring-1 ring-stone-300/90'
                          : 'shadow-sm ring-1 ring-black/5'
                    }`}
                    style={
                      day.effort === 0
                        ? undefined
                        : {
                            height: `${Math.max(6, h)}%`,
                            background: `linear-gradient(to top, ${from}, ${to})`,
                          }
                    }
                    title={`${day.shortLabel}: ${day.count} deadline(s), effort ${day.effort}`}
                  />
                  {/* Tooltip below bar — stays inside overflow region */}
                  <div className="pointer-events-none absolute left-1/2 top-full z-20 mt-1 hidden w-max min-w-[9rem] max-w-[12rem] -translate-x-1/2 rounded-md border border-stone-200 bg-white px-2.5 py-2 text-left text-[10px] leading-snug text-stone-700 shadow-lg group-hover:block">
                    <span className="font-medium text-stone-900">{day.shortLabel}</span>
                    <div className="mt-1 text-stone-600">
                      {day.count} due · effort {day.effort}
                    </div>
                    {isPeak ? (
                      <div className="mt-1.5 border-t border-stone-100 pt-1.5 text-orange-800">
                        Busiest day (effort)
                      </div>
                    ) : null}
                  </div>
                </div>
                <span
                  className={`mt-1 max-w-[3rem] truncate text-center text-[9px] leading-tight sm:text-[10px] ${
                    day.isToday ? 'font-semibold text-teal-800' : day.isPast ? 'text-stone-400' : 'text-stone-500'
                  }`}
                >
                  {day.isToday ? 'Today' : day.compactLabel}
                </span>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
