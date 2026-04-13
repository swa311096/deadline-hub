import type { AcademicItem } from '../../types/models'
import { formatDueDate } from '../../utils/format'
import { Modal } from '../ui/Modal'
import { ItemSourceBadges } from './ItemSourceBadges'

export function ItemDetailModal({
  item,
  courseName,
  open,
  onClose,
}: {
  item: AcademicItem | null
  courseName: string
  open: boolean
  onClose: () => void
}) {
  if (!item) return null

  return (
    <Modal open={open} onClose={onClose} title={item.title}>
      <div className="space-y-4 text-left text-sm text-stone-600">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-stone-400">Course</p>
          <p className="text-stone-900">{courseName}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-stone-400">Due</p>
            <p className="text-stone-900">{formatDueDate(item.dueAt)}</p>
          </div>
          {item.startAt ? (
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-stone-400">Starts</p>
              <p className="text-stone-900">{formatDueDate(item.startAt)}</p>
            </div>
          ) : null}
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-stone-400">Type</p>
            <p className="text-stone-900">{item.type.replace('_', ' ')}</p>
          </div>
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-stone-400">Effort</p>
            <p className="text-stone-900">{item.effortEstimate} pts</p>
          </div>
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-stone-400">Status</p>
            <p className="text-stone-900">{item.status.replace('_', ' ')}</p>
          </div>
        </div>
        {(item.moduleName || item.weekLabel) && (
          <div className="flex flex-wrap gap-4">
            {item.moduleName ? (
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-stone-400">Module</p>
                <p className="text-stone-900">{item.moduleName}</p>
              </div>
            ) : null}
            {item.weekLabel ? (
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-stone-400">Week</p>
                <p className="text-stone-900">{item.weekLabel}</p>
              </div>
            ) : null}
          </div>
        )}
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-stone-400">Description</p>
          <p className="mt-1 leading-relaxed">{item.description}</p>
        </div>
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-stone-400">Source</p>
          <div className="mt-2">
            <ItemSourceBadges item={item} />
          </div>
        </div>
        {item.sourceUrl ? (
          <a
            href={item.sourceUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex text-teal-700 underline decoration-teal-300 underline-offset-2 hover:text-teal-900"
          >
            Open in LMS
          </a>
        ) : null}
        <div className="rounded-lg bg-stone-50 px-3 py-2 text-xs text-stone-500">
          Priority score (internal): <span className="font-mono text-stone-700">{item.priorityScore}</span>
        </div>
      </div>
    </Modal>
  )
}
