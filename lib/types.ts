export type Difficulty = 'beginner' | 'intermediate' | 'advanced'

export type SystemId =
  | 'engine'
  | 'cooling'
  | 'lubrication'
  | 'brakes'
  | 'suspension'
  | 'transmission'
  | 'electrical'
  | 'body'

export interface CarSystem {
  id: SystemId
  label: string
  shortLabel: string
  description: string
  svgRegionId: string
  color: string         // CSS custom property value
  cssVar: string        // e.g. 'var(--color-sys-engine)'
  moduleCount: number
  criticalTopics: string[]
}

export interface Module {
  id: string
  systemId: SystemId
  title: string
  difficulty: Difficulty
  estimatedMinutes: number
  description: string
  lessons: Lesson[]
}

export interface Lesson {
  id: string
  moduleId: string
  title: string
  blocks: ContentBlock[]
  quiz?: Question[]
  checklist?: ChecklistItem[]
  specs?: SpecRow[]
}

export type ContentBlock =
  | { type: 'text';    content: string }
  | { type: 'heading'; content: string }
  | { type: 'warning'; content: string }
  | { type: 'tip';     content: string }
  | { type: 'image';   src: string; caption: string; alt: string }
  | { type: 'spec-table'; rows: SpecRow[] }

export interface SpecRow {
  label: string
  value: string
  unit?: string
  note?: string
}

export interface Question {
  id: string
  question: string
  options: string[]
  correctIndex: number
  explanation: string
}

export interface ChecklistItem {
  id: string
  step: string
  detail?: string
  warning?: string
  torqueSpec?: string
}

export interface UserProgress {
  completedLessons: string[]
  quizScores: Record<string, number>
  completedJobs: Record<string, string>   // jobId → ISO date
  bookmarks: string[]
  lastVisited: string
}
