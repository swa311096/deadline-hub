import type { AcademicItem } from '../../types/models'
import { formatDueDate } from '../../utils/format'
import { ItemSourceBadges } from './ItemSourceBadges'

export function ItemRow({
  item,
  courseName,
  onSelect,
}: {
  item: AcademicItem
  courseName: string
  onSelect: () => void
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className="group flex w-full flex-col gap-2 rounded-lg border border-stone-200 bg-white px-4 py-3 text-left transition hover:border-teal-300 hover:shadow-sm"
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <p className="font-medium text-stone-900 group-hover:text-teal-900">{item.title}</p>
          <p className="mt-0.5 text-xs text-stone-500">{courseName}</p>
        </div>
        <div className="shrink-0 text-right text-xs text-stone-600">
          <p className="font-medium text-stone-800">{formatDueDate(item.dueAt)}</p>
          <p className="text-stone-400">effort {item.effortEstimate}</p>
        </div>
      </div>
      <ItemSourceBadges item={item} />
    </button>
  )
}
