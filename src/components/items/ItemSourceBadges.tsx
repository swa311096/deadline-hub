import type { AcademicItem } from '../../types/models'
import { Badge } from '../ui/Badge'

function labelSource(st: AcademicItem['sourceType']): string {
  const map: Record<AcademicItem['sourceType'], string> = {
    official_calendar: 'Calendar',
    syllabus: 'Syllabus',
    content_topic: 'Content',
    announcement_derived: 'Announcement',
    inferred_nlp: 'Inferred (NLP)',
    manual: 'Manual',
  }
  return map[st]
}

export function ItemSourceBadges({ item }: { item: AcademicItem }) {
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <Badge variant="default" className="font-mono">
        {labelSource(item.sourceType)}
      </Badge>
      {item.isInferred ? <Badge variant="warn">Inferred</Badge> : null}
      {item.isConflict ? <Badge variant="danger">Date conflict</Badge> : null}
    </div>
  )
}
