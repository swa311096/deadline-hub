import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { useHubData } from '../../hooks/useHubData'
import { groupItemsByWeek } from '../../utils/grouping'
import { busiestWeekKey, rankItemsForPlanner, weekWorkloadScore } from '../../utils/workload'
import { formatDueDate } from '../../utils/format'
import { ItemSourceBadges } from '../items/ItemSourceBadges'
import { Badge } from '../ui/Badge'

export function WeeklyPlannerView() {
  const { items, courses } = useHubData()
  const courseMap = useMemo(() => new Map(courses.map((c) => [c.id, c.name])), [courses])

  const weeks = useMemo(() => groupItemsByWeek(items), [items])
  const busiest = useMemo(() => busiestWeekKey(weeks), [weeks])

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-stone-900">Weekly workload planner</h1>
        <p className="mt-1 max-w-2xl text-sm text-stone-600">
          Tasks grouped by academic week. Workload score blends effort, proximity to deadlines, conflicts, and
          overdue pressure. The busiest week is highlighted.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {courses.map((c) => (
          <Link
            key={c.id}
            to={`/course/${c.id}`}
            className="rounded-md border border-stone-200 bg-white px-3 py-1.5 text-xs font-medium text-stone-700 hover:border-teal-300"
          >
            {c.name}
          </Link>
        ))}
      </div>

      <div className="space-y-6">
        {[...weeks.entries()].map(([weekLabel, weekItems]) => {
          const score = weekWorkloadScore(weekItems)
          const isBusiest = weekLabel === busiest
          const ranked = rankItemsForPlanner(weekItems)

          return (
            <section
              key={weekLabel}
              className={`rounded-xl border bg-white p-5 shadow-sm ${
                isBusiest ? 'border-orange-300 ring-2 ring-orange-100' : 'border-stone-200'
              }`}
            >
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-semibold text-stone-900">{weekLabel}</h2>
                  <p className="text-xs text-stone-500">{weekItems.length} items</p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={isBusiest ? 'warn' : 'default'}>
                    Workload score: <span className="font-mono">{score}</span>
                  </Badge>
                  {isBusiest ? <Badge variant="warn">Busiest week</Badge> : null}
                </div>
              </div>

              <ol className="space-y-3">
                {ranked.map((item, idx) => (
                  <li
                    key={item.id}
                    className="flex flex-col gap-2 rounded-lg border border-stone-100 bg-stone-50/80 px-4 py-3 sm:flex-row sm:items-start sm:justify-between"
                  >
                    <div className="flex min-w-0 gap-3">
                      <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-xs font-semibold text-stone-500 ring-1 ring-stone-200">
                        {idx + 1}
                      </span>
                      <div className="min-w-0">
                        <p className="font-medium text-stone-900">{item.title}</p>
                        <p className="text-xs text-stone-500">
                          {courseMap.get(item.courseId)} · {formatDueDate(item.dueAt)}
                        </p>
                        <div className="mt-2">
                          <ItemSourceBadges item={item} />
                        </div>
                      </div>
                    </div>
                    <div className="shrink-0 text-right text-xs text-stone-500 sm:pl-4">
                      <p>
                        Effort <span className="font-mono text-stone-800">{item.effortEstimate}</span>
                      </p>
                      <p className="mt-1 text-[11px] uppercase tracking-wide text-stone-400">Urgency rank</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          )
        })}
      </div>
    </div>
  )
}
