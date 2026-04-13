import type {
  AcademicItem,
  Announcement,
  Course,
  CourseModule,
  ItemStatus,
  ItemType,
  ProfessorEmailSignal,
  SourceType,
} from '../types/models'

export const seedCourses: Course[] = [
  {
    id: 'c-mkt301',
    name: 'Principles of Marketing',
    term: 'Spring 2026',
    instructor: 'Dr. Priya Nair',
    sourcePlatform: 'Brightspace',
    syllabusSummary:
      'Customer value, segmentation, targeting, positioning, and the marketing mix. Grading: case analyses 30%, quizzes 15%, participation 10%, final project 25%, final exam 20%. Team case prep in breakout rooms.',
  },
  {
    id: 'c-acc201',
    name: 'Financial Accounting I',
    term: 'Spring 2026',
    instructor: 'James Okonkwo, CPA',
    sourcePlatform: 'Canvas',
    syllabusSummary:
      'Financial statements, accrual accounting, inventory, receivables, and internal controls. Weekly Connect homework, three exams, and ethics discussion threads. Calculator policy posted in Week 1.',
  },
  {
    id: 'c-mgt220',
    name: 'Organizational Behavior',
    term: 'Spring 2026',
    instructor: 'Prof. Sofia Reyes',
    sourcePlatform: 'Brightspace',
    syllabusSummary:
      'Motivation, teams, leadership, culture, and change. Includes group project with milestones, peer evaluations, and a midterm focused on applied scenarios.',
  },
  {
    id: 'c-str401',
    name: 'Strategic Management',
    term: 'Spring 2026',
    instructor: 'Daniel Brooks, MBA',
    sourcePlatform: 'Moodle',
    syllabusSummary:
      'Industry analysis, competitive advantage, corporate strategy, and implementation. Capstone-style strategy memo, live case week, and peer-reviewed drafts before final submission.',
  },
]

/** Raw rows before enrichment (priority/conflict/effort fill). */
interface RawItem {
  id: string
  title: string
  courseId: string
  type: ItemType
  description: string
  dueAt: string | null
  startAt: string | null
  weekLabel: string | null
  moduleName: string | null
  effortEstimate?: number
  priorityScore?: number
  status: ItemStatus
  sourceType: SourceType
  sourceUrl: string | null
  isInferred: boolean
}

export const rawItems: RawItem[] = [
  {
    id: 'i-1',
    title: 'Case analysis 3 — Segmentation & targeting',
    courseId: 'c-mkt301',
    type: 'assignment',
    description:
      'Apply STP to the assigned B2B case; submit memo (2 pages) plus one-page exhibit. Rubric in Content.',
    dueAt: '2026-04-14T23:59:00',
    startAt: '2026-04-07T09:00:00',
    weekLabel: 'Week 11',
    moduleName: 'Segmentation & targeting',
    status: 'in_progress',
    sourceType: 'official_calendar',
    sourceUrl: 'https://brightspace.example/mkt301/case3',
    isInferred: false,
  },
  {
    id: 'i-2',
    title: 'Quiz — Pricing & break-even',
    courseId: 'c-mkt301',
    type: 'quiz',
    description: 'Timed 25 minutes; two attempts; covers Chapters 9–10.',
    dueAt: '2026-04-13T12:00:00',
    startAt: null,
    weekLabel: 'Week 11',
    moduleName: 'Pricing',
    status: 'not_started',
    sourceType: 'content_topic',
    sourceUrl: null,
    isInferred: false,
  },
  {
    id: 'i-3',
    title: 'Reading: Kotler — STP & positioning',
    courseId: 'c-mkt301',
    type: 'reading',
    description: 'Focus sections on perceptual maps; come prepared for in-class poll.',
    dueAt: '2026-04-15T09:00:00',
    startAt: null,
    weekLabel: 'Week 11',
    moduleName: 'Segmentation & targeting',
    status: 'not_started',
    sourceType: 'syllabus',
    sourceUrl: null,
    isInferred: false,
  },
  {
    id: 'i-4',
    title: 'Case analysis 3 — Segmentation & targeting',
    courseId: 'c-mkt301',
    type: 'assignment',
    description:
      'Second listing imported from syllabus PDF; due date disagrees with the official calendar entry.',
    dueAt: '2026-04-16T23:59:00',
    startAt: null,
    weekLabel: 'Week 11',
    moduleName: 'Assignments',
    status: 'not_started',
    sourceType: 'syllabus',
    sourceUrl: null,
    isInferred: false,
  },
  {
    id: 'i-5',
    title: 'Discussion: Revenue recognition in the news',
    courseId: 'c-acc201',
    type: 'discussion',
    description:
      'Find a current article; post a 250-word summary linking to ASC 606 themes. Reply to two classmates.',
    dueAt: '2026-04-14T08:00:00',
    startAt: null,
    weekLabel: 'Week 11',
    moduleName: 'Revenue & receivables',
    status: 'not_started',
    sourceType: 'official_calendar',
    sourceUrl: 'https://canvas.example/acc201/discuss',
    isInferred: false,
  },
  {
    id: 'i-6',
    title: 'Problem set — Adjusting entries',
    courseId: 'c-acc201',
    type: 'assignment',
    description: 'Excel template provided; show journal entries and updated trial balance.',
    dueAt: '2026-04-18T23:59:00',
    startAt: null,
    weekLabel: 'Week 11',
    moduleName: 'Closing & adjustments',
    status: 'not_started',
    sourceType: 'official_calendar',
    sourceUrl: null,
    isInferred: false,
  },
  {
    id: 'i-7',
    title: 'Reflection — fraud triangle (Week 11)',
    courseId: 'c-acc201',
    type: 'reflection',
    description:
      'Private journal prompt auto-detected from lecture slides; verify due time in Canvas Grades.',
    dueAt: '2026-04-20T17:00:00',
    startAt: null,
    weekLabel: 'Week 12',
    moduleName: 'Ethics & internal control',
    status: 'not_started',
    sourceType: 'inferred_nlp',
    sourceUrl: null,
    isInferred: true,
  },
  {
    id: 'i-8',
    title: 'Team charter & working norms',
    courseId: 'c-mgt220',
    type: 'assignment',
    description: 'One-page charter signed by all members; upload PDF to the group folder.',
    dueAt: '2026-04-10T23:59:00',
    startAt: null,
    weekLabel: 'Week 10',
    moduleName: 'Teams',
    status: 'not_started',
    sourceType: 'official_calendar',
    sourceUrl: 'https://brightspace.example/mgt220/charter',
    isInferred: false,
  },
  {
    id: 'i-9',
    title: 'Pre-class quiz — Motivation theories',
    courseId: 'c-mgt220',
    type: 'quiz',
    description: 'Covers Maslow, ERG, expectancy, and goal-setting readings.',
    dueAt: '2026-04-16T08:00:00',
    startAt: null,
    weekLabel: 'Week 11',
    moduleName: 'Motivation',
    status: 'not_started',
    sourceType: 'content_topic',
    sourceUrl: null,
    isInferred: false,
  },
  {
    id: 'i-10',
    title: 'Group project milestone — Stakeholder map',
    courseId: 'c-mgt220',
    type: 'project_deliverable',
    description: 'Power/interest grid + list of top 5 stakeholders with evidence from the case.',
    dueAt: '2026-04-22T15:30:00',
    startAt: null,
    weekLabel: 'Week 12',
    moduleName: 'Group project',
    status: 'not_started',
    sourceType: 'syllabus',
    sourceUrl: null,
    isInferred: false,
  },
  {
    id: 'i-11',
    title: 'Midterm — Organizational Behavior',
    courseId: 'c-mgt220',
    type: 'exam',
    description: 'In-person; closed book; emphasis on cases and short applied prompts.',
    dueAt: '2026-04-25T19:00:00',
    startAt: null,
    weekLabel: 'Week 12',
    moduleName: 'Assessments',
    status: 'not_started',
    sourceType: 'announcement_derived',
    sourceUrl: null,
    isInferred: false,
  },
  {
    id: 'i-12',
    title: 'Peer review draft — Strategy memo',
    courseId: 'c-str401',
    type: 'assignment',
    description: 'Upload Part A (situation + problem); two peers assigned automatically in Moodle.',
    dueAt: '2026-04-13T23:59:00',
    startAt: null,
    weekLabel: 'Week 11',
    moduleName: 'Strategy memo workshop',
    status: 'in_progress',
    sourceType: 'official_calendar',
    sourceUrl: null,
    isInferred: false,
  },
  {
    id: 'i-13',
    title: 'Mini-presentation — Competitor analysis',
    courseId: 'c-str401',
    type: 'presentation',
    description: '7 minutes; Porter’s five forces; one slide deck + appendix references.',
    dueAt: '2026-04-17T14:00:00',
    startAt: null,
    weekLabel: 'Week 11',
    moduleName: 'Industry & competition',
    status: 'not_started',
    sourceType: 'manual',
    sourceUrl: null,
    isInferred: false,
  },
  {
    id: 'i-14',
    title: 'Peer review draft — Strategy memo',
    courseId: 'c-str401',
    type: 'discussion',
    description:
      'Duplicate line parsed from an announcement; due time may be stale—confirm in official calendar.',
    dueAt: '2026-04-15T23:59:00',
    startAt: null,
    weekLabel: 'Week 11',
    moduleName: 'Announcements',
    status: 'not_started',
    sourceType: 'announcement_derived',
    sourceUrl: null,
    isInferred: true,
  },
]

export const seedModules: CourseModule[] = [
  {
    id: 'm-mkt-1',
    courseId: 'c-mkt301',
    title: 'Introduction & marketing planning',
    order: 1,
    weekLabel: 'Weeks 1–3',
    itemIds: [],
  },
  {
    id: 'm-mkt-2',
    courseId: 'c-mkt301',
    title: 'Segmentation, targeting & positioning',
    order: 2,
    weekLabel: 'Week 11',
    itemIds: ['i-1', 'i-3', 'i-4'],
  },
  {
    id: 'm-acc-1',
    courseId: 'c-acc201',
    title: 'Revenue, receivables & cash',
    order: 2,
    weekLabel: 'Week 11',
    itemIds: ['i-5', 'i-6'],
  },
  {
    id: 'm-acc-2',
    courseId: 'c-acc201',
    title: 'Ethics & reflection',
    order: 3,
    weekLabel: 'Week 12',
    itemIds: ['i-7'],
  },
  {
    id: 'm-mgt-1',
    courseId: 'c-mgt220',
    title: 'Teams & motivation',
    order: 1,
    weekLabel: 'Weeks 10–11',
    itemIds: ['i-8', 'i-9'],
  },
  {
    id: 'm-mgt-2',
    courseId: 'c-mgt220',
    title: 'Project & exams',
    order: 2,
    weekLabel: 'Weeks 11–12',
    itemIds: ['i-10', 'i-11'],
  },
  {
    id: 'm-str-1',
    courseId: 'c-str401',
    title: 'Memo workshop & competition',
    order: 1,
    weekLabel: 'Week 11',
    itemIds: ['i-12', 'i-13', 'i-14'],
  },
]

export const seedAnnouncements: Announcement[] = [
  {
    id: 'a-1',
    courseId: 'c-mkt301',
    title: 'Office hours moved to Thursday Zoom',
    body: 'Same 3–5pm window; link in the course navbar. Bring Case 3 questions.',
    postedAt: '2026-04-12T16:02:00',
    sourceUrl: null,
  },
  {
    id: 'a-2',
    courseId: 'c-acc201',
    title: 'Connect — Chapter 7 homework reopened',
    body: 'Technical issue Friday night; deadline extended 24h for full credit. No other changes.',
    postedAt: '2026-04-11T09:45:00',
    sourceUrl: null,
  },
  {
    id: 'a-3',
    courseId: 'c-mgt220',
    title: 'Midterm seating chart',
    body: 'Room assignments are in the spreadsheet below. Arrive 10 minutes early with student ID.',
    postedAt: '2026-04-10T18:30:00',
    sourceUrl: 'https://brightspace.example/mgt220/midterm-seats',
  },
  {
    id: 'a-4',
    courseId: 'c-str401',
    title: 'Strategy memo draft — peer review opens tonight',
    body: 'Upload before 11:59pm. Reviews due 48 hours after assignment; use the rubric in Week 11.',
    postedAt: '2026-04-09T12:00:00',
    sourceUrl: null,
  },
]

/** Mock: messages forwarded/synced from school email — professor-sent course updates. */
export const seedProfessorEmailSignals: ProfessorEmailSignal[] = [
  {
    id: 'e-1',
    courseId: 'c-mkt301',
    professorName: 'Dr. Priya Nair',
    fromAddress: 'pnair@business.school.edu',
    subjectLine: 'RE: Case 3 — one-day extension',
    preview:
      'Hi everyone — I’m granting a one-day extension on Case Analysis 3. New deadline Wednesday 4/16 11:59pm. Rubric unchanged.',
    receivedAt: '2026-04-12T09:14:00',
    category: 'deadline_change',
    summary:
      'Professor extended Case Analysis 3 by one day; rubric is unchanged. Applies to all sections.',
    actionItem: 'Submit Case Analysis 3 by Wed Apr 16, 11:59 PM (updated deadline).',
    relatedItemTitle: 'Case analysis 3 — Segmentation & targeting',
  },
  {
    id: 'e-2',
    courseId: 'c-acc201',
    professorName: 'James Okonkwo, CPA',
    fromAddress: 'jokonkwo@business.school.edu',
    subjectLine: 'Extra practice set (optional) + exam focus',
    preview:
      'Attached is an optional problem set on receivables. Not graded, but Exam 2 will emphasize journal entries similar to problems 3–6.',
    receivedAt: '2026-04-11T15:22:00',
    category: 'workload',
    summary:
      'Optional receivables problem set posted; Exam 2 will lean on journal-entry style questions like items 3–6.',
    actionItem: 'Complete optional problem set 3–6 before Exam 2 (recommended, not graded).',
  },
  {
    id: 'e-3',
    courseId: 'c-mgt220',
    professorName: 'Prof. Sofia Reyes',
    fromAddress: 'sreyes@business.school.edu',
    subjectLine: 'Midterm — room change for Section B',
    preview:
      'Section B only: we’re moving to Harper Hall 204 (same time). Section A unchanged. See seating chart link in Brightspace.',
    receivedAt: '2026-04-10T11:03:00',
    category: 'announcement',
    summary: 'Only Section B: midterm room moved to Harper Hall 204; time unchanged. Check Brightspace seating chart.',
    actionItem: 'If you are Section B, go to Harper Hall 204 for the OB midterm; verify seat on the chart.',
    relatedItemTitle: 'Midterm — Organizational Behavior',
  },
  {
    id: 'e-4',
    courseId: 'c-str401',
    professorName: 'Daniel Brooks, MBA',
    fromAddress: 'dbrooks@business.school.edu',
    subjectLine: 'Peer review window + rubric reminder',
    preview:
      'Friendly reminder: peer reviews for the strategy memo draft open tonight after upload. Please use the Week 11 rubric columns when scoring.',
    receivedAt: '2026-04-09T08:47:00',
    category: 'announcement',
    summary:
      'Peer review for the strategy memo draft opens after tonight’s upload deadline; scoring must follow the Week 11 rubric.',
    actionItem: 'Upload memo draft on time, then complete two peer reviews using the Week 11 rubric columns.',
    relatedItemTitle: 'Peer review draft — Strategy memo',
  },
  {
    id: 'e-5',
    courseId: 'c-acc201',
    professorName: 'James Okonkwo, CPA',
    fromAddress: 'jokonkwo@business.school.edu',
    subjectLine: 'Discussion thread — post by Friday please',
    preview:
      'I’ve posted a follow-up prompt in the revenue recognition thread. Please add at least one reply by Friday noon so peers can reference your point in class.',
    receivedAt: '2026-04-08T14:30:00',
    category: 'workload',
    summary:
      'New follow-up prompt in the revenue recognition discussion; at least one reply needed for class cross-reference.',
    actionItem: 'Post at least one reply in the revenue recognition thread by Fri Apr 10, 12:00 PM.',
    relatedItemTitle: 'Discussion: Revenue recognition in the news',
  },
  {
    id: 'e-6',
    courseId: 'c-mkt301',
    professorName: 'Dr. Priya Nair',
    fromAddress: 'pnair@business.school.edu',
    subjectLine: 'Guest speaker + optional reflection credit',
    preview:
      'We have a product marketing lead visiting Thursday 3pm (same Zoom as lecture). Optional 150-word reflection due Sunday if you attend live or watch the recording.',
    receivedAt: '2026-04-07T10:00:00',
    category: 'workload',
    summary:
      'Guest speaker session Thursday 3pm (Zoom link in calendar); optional extra credit via short reflection.',
    actionItem: 'Attend or watch recording, then submit optional 150-word reflection by Sun Apr 13 if claiming credit.',
  },
]

function toAcademicItem(r: RawItem): AcademicItem {
  return {
    ...r,
    effortEstimate: r.effortEstimate ?? 0,
    priorityScore: r.priorityScore ?? 0,
    isConflict: false,
  }
}

export function buildSeedItems(): AcademicItem[] {
  return rawItems.map(toAcademicItem)
}
