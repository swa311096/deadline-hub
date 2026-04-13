import type { AcademicItem, HubDataset } from '../types/models'
import { applyConflictFlags } from '../utils/conflicts'
import { effortForType } from '../utils/effortDefaults'
import { computePriorityScore } from '../utils/priority'
import {
  buildSeedItems,
  seedAnnouncements,
  seedCourses,
  seedModules,
  seedProfessorEmailSignals,
} from './seed'

function enrichItems(items: AcademicItem[]): AcademicItem[] {
  const withEffort = items.map((i) => ({
    ...i,
    effortEstimate: i.effortEstimate || effortForType(i.type),
  }))
  const scored = withEffort.map((i) => ({
    ...i,
    priorityScore: computePriorityScore({ ...i, priorityScore: 0 }),
  }))
  return applyConflictFlags(scored)
}

export function getDataset(): HubDataset {
  const base = buildSeedItems()
  return {
    courses: seedCourses,
    items: enrichItems(base),
    modules: seedModules,
    announcements: seedAnnouncements,
    professorEmailSignals: seedProfessorEmailSignals,
  }
}

export function courseById(courseId: string) {
  return getDataset().courses.find((c) => c.id === courseId)
}
