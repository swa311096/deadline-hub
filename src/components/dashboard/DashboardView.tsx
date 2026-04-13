import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import type { AcademicItem, ItemType } from '../../types/models'
import { useHubData } from '../../hooks/useHubData'
import { filterDashboardItems, type DashboardFilters } from '../../utils/filters'
import { groupDashboardItems, type DashboardBucket } from '../../utils/grouping'
import { ProfessorEmailSignals } from './ProfessorEmailSignals'
import { ScheduleCongestionChart } from './ScheduleCongestionChart'
import { ItemDetailModal } from '../items/ItemDetailModal'
import { ItemRow } from '../items/ItemRow'

const BUCKET_ORDER: DashboardBucket[] = ['overdue', 'today', 'this_week', 'later', 'no_date']

const BUCKET_LABEL: Record<DashboardBucket, string> = {
  overdue: 'Overdue',
  today: 'Today',
  this_week: 'This week',
  later: 'Later',
  no_date: 'No due date',
}

const ALL_TYPES: ItemType[] = [
  'reading',
  'discussion',
  'quiz',
  'reflection',
  'assignment',
  'project_deliverable',
  'presentation',
  'exam',
  'other',
]

function toggle<T>(list: T[], v: T): T[] {
  return list.includes(v) ? list.filter((x) => x !== v) : [...list, v]
}

export function DashboardView() {
  const { courses, items, professorEmailSignals } = useHubData()
  const courseMap = useMemo(() => new Map(courses.map((c) => [c.id, c.name])), [courses])

  const [filters, setFilters] = useState<DashboardFilters>({
    courseIds: [],
    types: [],
  })
  const [sortDesc, setSortDesc] = useState(false)
  const [selected, setSelected] = useState<AcademicItem | null>(null)

  const filtered = useMemo(() => filterDashboardItems(items, filters), [items, filters])
  const buckets = useMemo(() => groupDashboardItems(filtered), [filtered])

  const flatSorted = useMemo(() => {
    const list = [...filtered]
    list.sort((a, b) => {
      const ta = a.dueAt ? new Date(a.dueAt).getTime() : Number.POSITIVE_INFINITY
      const tb = b.dueAt ? new Date(b.dueAt).getTime() : Number.POSITIVE_INFINITY
      return sortDesc ? tb - ta : ta - tb
    })
    return list
  }, [filtered, sortDesc])

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-stone-900">Deadline dashboard</h1>
          <p className="mt-1 max-w-2xl text-sm text-stone-600">
            LMS deadlines plus professor email updates in one place. Open any row for details.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {courses.map((c) => (
            <Link
              key={c.id}
              to={`/course/${c.id}`}
              className="rounded-md border border-stone-200 bg-white px-3 py-1.5 text-xs font-medium text-stone-700 hover:border-teal-300 hover:text-teal-900"
            >
              {c.name}
            </Link>
          ))}
        </div>
      </div>

      <ProfessorEmailSignals signals={professorEmailSignals} courseName={(id) => courseMap.get(id) ?? id} />

      <section className="rounded-xl border border-stone-200 bg-white p-5 shadow-sm">
        <h2 className="text-sm font-semibold text-stone-900">Filters</h2>
        <div className="mt-4 grid gap-6 lg:grid-cols-2">
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-stone-400">Course</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {courses.map((c) => {
                const on = filters.courseIds.includes(c.id)
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() =>
                      setFilters((f) => ({ ...f, courseIds: toggle(f.courseIds, c.id) }))
                    }
                    className={`rounded-md px-2.5 py-1 text-xs font-medium ring-1 ring-inset transition ${
                      on
                        ? 'bg-teal-700 text-white ring-teal-700'
                        : 'bg-stone-50 text-stone-600 ring-stone-200 hover:bg-stone-100'
                    }`}
                  >
                    {c.name}
                  </button>
                )
              })}
            </div>
          </div>
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-stone-400">Type</p>
            <div className="mt-2 flex max-h-36 flex-wrap gap-1.5 overflow-y-auto pr-1">
              {ALL_TYPES.map((t) => {
                const on = filters.types.includes(t)
                return (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setFilters((f) => ({ ...f, types: toggle(f.types, t) }))}
                    className={`rounded-md px-2 py-0.5 text-xs capitalize ring-1 ring-inset ${
                      on
                        ? 'bg-stone-900 text-white ring-stone-900'
                        : 'bg-white text-stone-600 ring-stone-200 hover:bg-stone-50'
                    }`}
                  >
                    {t.replace('_', ' ')}
                  </button>
                )
              })}
            </div>
          </div>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-stone-100 pt-4">
          <span className="text-xs text-stone-500">Flat list sort (due date)</span>
          <button
            type="button"
            onClick={() => setSortDesc((s) => !s)}
            className="rounded-md border border-stone-200 bg-stone-50 px-3 py-1.5 text-xs font-medium text-stone-800 hover:bg-stone-100"
          >
            {sortDesc ? 'Newest first' : 'Soonest first'}
          </button>
          <button
            type="button"
            onClick={() => setFilters({ courseIds: [], types: [] })}
            className="text-xs text-teal-700 underline-offset-2 hover:underline"
          >
            Clear filters
          </button>
        </div>
      </section>

      <ScheduleCongestionChart items={filtered} />

      <section className="space-y-6">
        <h2 className="text-sm font-semibold text-stone-900">By urgency</h2>
        <div className="grid gap-6 lg:grid-cols-2">
          {BUCKET_ORDER.map((key) => (
            <div key={key} className="rounded-xl border border-stone-200 bg-white p-4 shadow-sm">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="text-sm font-medium text-stone-800">{BUCKET_LABEL[key]}</h3>
                <span className="rounded-full bg-stone-100 px-2 py-0.5 text-xs text-stone-600">
                  {buckets[key].length}
                </span>
              </div>
              <ul className="space-y-2">
                {buckets[key].length === 0 ? (
                  <li className="text-sm text-stone-400">Nothing here.</li>
                ) : (
                  buckets[key].map((item) => (
                    <li key={item.id}>
                      <ItemRow
                        item={item}
                        courseName={courseMap.get(item.courseId) ?? item.courseId}
                        onSelect={() => setSelected(item)}
                      />
                    </li>
                  ))
                )}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-xl border border-stone-200 bg-white p-5 shadow-sm">
        <div className="mb-4 flex items-center justify-between gap-2">
          <h2 className="text-sm font-semibold text-stone-900">Sorted list</h2>
          <span className="text-xs text-stone-500">{flatSorted.length} items</span>
        </div>
        <ul className="space-y-2">
          {flatSorted.map((item) => (
            <li key={`flat-${item.id}`}>
              <ItemRow
                item={item}
                courseName={courseMap.get(item.courseId) ?? item.courseId}
                onSelect={() => setSelected(item)}
              />
            </li>
          ))}
        </ul>
      </section>

      <ItemDetailModal
        item={selected}
        open={!!selected}
        onClose={() => setSelected(null)}
        courseName={selected ? (courseMap.get(selected.courseId) ?? '') : ''}
      />
    </div>
  )
}
