export type SourcePlatform = 'Brightspace' | 'Canvas' | 'Blackboard' | 'Moodle'

export type ItemType =
  | 'reading'
  | 'discussion'
  | 'quiz'
  | 'reflection'
  | 'assignment'
  | 'project_deliverable'
  | 'presentation'
  | 'exam'
  | 'other'

export type ItemStatus = 'not_started' | 'in_progress' | 'submitted' | 'done'

export type SourceType =
  | 'official_calendar'
  | 'syllabus'
  | 'content_topic'
  | 'announcement_derived'
  | 'inferred_nlp'
  | 'manual'

export interface Course {
  id: string
  name: string
  term: string
  instructor: string
  sourcePlatform: SourcePlatform
  syllabusSummary: string
}

export interface AcademicItem {
  id: string
  title: string
  courseId: string
  type: ItemType
  description: string
  dueAt: string | null
  startAt: string | null
  weekLabel: string | null
  moduleName: string | null
  effortEstimate: number
  priorityScore: number
  status: ItemStatus
  sourceType: SourceType
  sourceUrl: string | null
  isInferred: boolean
  isConflict: boolean
}

export interface Announcement {
  id: string
  courseId: string
  title: string
  body: string
  postedAt: string
  sourceUrl: string | null
}

export interface CourseModule {
  id: string
  courseId: string
  title: string
  order: number
  weekLabel: string | null
  itemIds: string[]
}

/** Parsed signals from course-related professor email (prototype / mock inbox sync). */
export type EmailSignalCategory = 'deadline_change' | 'workload' | 'announcement'

export interface ProfessorEmailSignal {
  id: string
  courseId: string
  professorName: string
  fromAddress: string
  subjectLine: string
  preview: string
  receivedAt: string
  category: EmailSignalCategory
  /** Short summary of the email (for the expanded list). */
  summary: string
  /** Clear, imperative action for the student. */
  actionItem: string
  /** Optional: assignment or topic mentioned in the email. */
  relatedItemTitle?: string
}

export interface HubDataset {
  courses: Course[]
  items: AcademicItem[]
  modules: CourseModule[]
  announcements: Announcement[]
  professorEmailSignals: ProfessorEmailSignal[]
}
