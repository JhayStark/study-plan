export type TaskType = "read" | "code" | "build"

export interface DailyTask {
  id: string
  type: TaskType
  hour: number // 1, 2, or 3
  title: string
  description: string
  resource?: string
  resourceUrl?: string
}

export interface Week {
  weekNumber: number
  title: string
  focus: string
  tasks: DailyTask[]
}

export interface Phase {
  id: number
  title: string
  duration: string
  months: string
  description: string
  weeks: Week[]
}

export interface DayProgress {
  date: string // YYYY-MM-DD
  phase: number
  week: number
  completedTaskIds: string[]
  allComplete: boolean
}

export interface UserProgress {
  currentPhase: number
  currentWeek: number
  startDate: string // YYYY-MM-DD
  streak: number
  longestStreak: number
  totalDaysComplete: number
  days: Record<string, DayProgress> // keyed by YYYY-MM-DD
}
