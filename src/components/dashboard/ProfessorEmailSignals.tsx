import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import type { EmailSignalCategory, ProfessorEmailSignal } from '../../types/models'
import { formatEmailReceived } from '../../utils/format'
import { Badge } from '../ui/Badge'

function categoryLabel(c: EmailSignalCategory): string {
  if (c === 'deadline_change') return 'Deadline change'
  if (c === 'workload') return 'Work / deliverables'
  return 'Announcement'
}

function categoryVariant(
  c: EmailSignalCategory,
): 'accent' | 'warn' | 'default' {
  if (c === 'deadline_change') return 'warn'
  if (c === 'workload') return 'accent'
  return 'default'
}

export function ProfessorEmailSignals({
  signals,
  courseName,
}: {
  signals: ProfessorEmailSignal[]
  courseName: (courseId: string) => string
}) {
  const [open, setOpen] = useState(false)

  const sorted = useMemo(
    () => [...signals].sort((a, b) => new Date(b.receivedAt).getTime() - new Date(a.receivedAt).getTime()),
    [signals],
  )

  if (sorted.length === 0) return null

  const n = sorted.length
  const titleText = `Urgent updates from emails - ${n} update${n === 1 ? '' : 's'}`

  return (
    <section className="overflow-hidden rounded-xl border border-teal-200/80 bg-white shadow-sm ring-1 ring-teal-100/80">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-3 bg-gradient-to-r from-teal-50/95 to-white px-4 py-3.5 text-left transition hover:from-teal-50 hover:to-stone-50/80"
      >
        <span className="text-sm font-semibold text-stone-900">{titleText}</span>
        <span className="flex shrink-0 items-center gap-2 text-xs text-stone-500">
          {open ? 'Hide' : 'Show'}
          <span
            className={`inline-block text-stone-400 transition ${open ? 'rotate-180' : ''}`}
            aria-hidden
          >
            ▼
          </span>
        </span>
      </button>

      {open ? (
        <div className="border-t border-teal-100/80 bg-white px-4 py-4">
          <p className="mb-4 text-xs text-stone-500">
            Mock inbox sync — each row is a condensed read with a single action to do.
          </p>
          <ol className="space-y-4">
            {sorted.map((sig, index) => (
              <li
                key={sig.id}
                className="rounded-lg border border-stone-200 bg-stone-50/50 p-4"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal-700 text-xs font-semibold text-white">
                    {index + 1}
                  </span>
                  <Badge variant={categoryVariant(sig.category)}>{categoryLabel(sig.category)}</Badge>
                  <Link
                    to={`/course/${sig.courseId}`}
                    className="text-xs font-medium text-teal-800 hover:underline"
                  >
                    {courseName(sig.courseId)}
                  </Link>
                  <span className="text-[11px] text-stone-400">
                    {formatEmailReceived(sig.receivedAt)}
                  </span>
                </div>
                <p className="mt-2 text-sm font-medium text-stone-900">{sig.subjectLine}</p>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">{sig.summary}</p>
                <div className="mt-3 rounded-md border border-teal-200/80 bg-teal-50/80 px-3 py-2">
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-teal-900">
                    Action
                  </p>
                  <p className="mt-1 text-sm font-medium text-teal-950">{sig.actionItem}</p>
                </div>
                {sig.relatedItemTitle ? (
                  <p className="mt-2 text-[11px] text-stone-500">
                    Related: <span className="text-stone-700">{sig.relatedItemTitle}</span>
                  </p>
                ) : null}
              </li>
            ))}
          </ol>
        </div>
      ) : null}
    </section>
  )
}
