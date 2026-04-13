import { useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useHubData } from '../../hooks/useHubData'
import { formatDateShort, formatDueDate } from '../../utils/format'
import { ItemSourceBadges } from '../items/ItemSourceBadges'
import { Badge } from '../ui/Badge'

export function CourseDetailView() {
  const { courseId } = useParams<{ courseId: string }>()
  const { courses, items, modules, announcements } = useHubData()

  const course = useMemo(
    () => courses.find((c) => c.id === courseId) ?? null,
    [courses, courseId],
  )

  const courseModules = useMemo(() => {
    if (!course) return []
    return modules
      .filter((m) => m.courseId === course.id)
      .sort((a, b) => a.order - b.order)
  }, [modules, course])

  const itemMap = useMemo(() => new Map(items.map((i) => [i.id, i])), [items])

  const courseItems = useMemo(
    () => items.filter((i) => i.courseId === course?.id),
    [items, course],
  )

  /** Demo “today” aligned with seed data (avoids impure Date.now in render). */
  const upcoming = useMemo(() => {
    const now = new Date('2026-04-13T12:00:00').getTime()
    return [...courseItems]
      .filter((i) => i.dueAt && new Date(i.dueAt).getTime() >= now - 86_400_000)
      .sort((a, b) => {
        const ta = a.dueAt ? new Date(a.dueAt).getTime() : 0
        const tb = b.dueAt ? new Date(b.dueAt).getTime() : 0
        return ta - tb
      })
      .slice(0, 8)
  }, [courseItems])

  const recentAnnouncements = useMemo(() => {
    if (!course) return []
    return announcements
      .filter((a) => a.courseId === course.id)
      .sort((a, b) => new Date(b.postedAt).getTime() - new Date(a.postedAt).getTime())
      .slice(0, 4)
  }, [announcements, course])

  if (!course) {
    return (
      <div className="rounded-xl border border-stone-200 bg-white p-8 text-center shadow-sm">
        <p className="text-stone-600">Course not found.</p>
        <Link to="/" className="mt-4 inline-block text-sm text-teal-700 hover:underline">
          Back to dashboard
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-teal-700">{course.term}</p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-stone-900">{course.name}</h1>
          <p className="mt-2 text-sm text-stone-600">
            {course.instructor} · synced from {course.sourcePlatform}
          </p>
        </div>
        <Link
          to="/"
          className="rounded-md border border-stone-200 bg-white px-3 py-2 text-sm font-medium text-stone-700 hover:border-teal-300"
        >
          ← Dashboard
        </Link>
      </div>

      <section className="rounded-xl border border-stone-200 bg-white p-6 shadow-sm">
        <h2 className="text-sm font-semibold text-stone-900">Syllabus summary</h2>
        <p className="mt-3 text-sm leading-relaxed text-stone-600">{course.syllabusSummary}</p>
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-xl border border-stone-200 bg-white p-6 shadow-sm">
          <h2 className="text-sm font-semibold text-stone-900">Upcoming deadlines</h2>
          <ul className="mt-4 space-y-3">
            {upcoming.length === 0 ? (
              <li className="text-sm text-stone-400">No upcoming deadlines.</li>
            ) : (
              upcoming.map((item) => (
                <li
                  key={item.id}
                  className="rounded-lg border border-stone-100 bg-stone-50/80 px-3 py-3 text-sm"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <p className="font-medium text-stone-900">{item.title}</p>
                    <span className="text-xs text-stone-500">{formatDueDate(item.dueAt)}</span>
                  </div>
                  <div className="mt-2">
                    <ItemSourceBadges item={item} />
                  </div>
                </li>
              ))
            )}
          </ul>
        </section>

        <section className="rounded-xl border border-stone-200 bg-white p-6 shadow-sm">
          <h2 className="text-sm font-semibold text-stone-900">Recent announcements</h2>
          <ul className="mt-4 space-y-4">
            {recentAnnouncements.map((a) => (
              <li key={a.id} className="border-b border-stone-100 pb-4 last:border-0 last:pb-0">
                <p className="font-medium text-stone-900">{a.title}</p>
                <p className="mt-1 text-xs text-stone-400">{formatDateShort(a.postedAt)}</p>
                <p className="mt-2 text-sm text-stone-600">{a.body}</p>
                {a.sourceUrl ? (
                  <a
                    href={a.sourceUrl}
                    className="mt-2 inline-block text-xs text-teal-700 hover:underline"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Link
                  </a>
                ) : null}
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="rounded-xl border border-stone-200 bg-white p-6 shadow-sm">
        <h2 className="text-sm font-semibold text-stone-900">Weekly modules</h2>
        <div className="mt-4 space-y-6">
          {courseModules.map((mod) => (
            <div key={mod.id} className="rounded-lg border border-stone-100 bg-stone-50/50 p-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-medium text-stone-900">{mod.title}</h3>
                {mod.weekLabel ? (
                  <Badge variant="muted">{mod.weekLabel}</Badge>
                ) : null}
              </div>
              <ul className="mt-3 space-y-2">
                {mod.itemIds.length === 0 ? (
                  <li className="text-sm text-stone-400">No linked items in seed data.</li>
                ) : (
                  mod.itemIds.map((id) => {
                    const item = itemMap.get(id)
                    if (!item) return null
                    return (
                      <li
                        key={id}
                        className="rounded-md border border-stone-200 bg-white px-3 py-2 text-sm text-stone-700"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-medium text-stone-900">{item.title}</span>
                          <span className="text-xs text-stone-500">{formatDueDate(item.dueAt)}</span>
                        </div>
                        <div className="mt-2">
                          <ItemSourceBadges item={item} />
                        </div>
                      </li>
                    )
                  })
                )}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
