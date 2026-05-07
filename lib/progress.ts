import { UserProgress, DayProgress } from "./types"
import { getWeek, CURRICULUM } from "./curriculum"

const STORAGE_KEY = "js-tracker-progress"

export function getTodayKey(): string {
  return new Date().toISOString().split("T")[0]
}

export function getDefaultProgress(): UserProgress {
  return {
    currentPhase: 1,
    currentWeek: 1,
    startDate: getTodayKey(),
    streak: 0,
    longestStreak: 0,
    totalDaysComplete: 0,
    days: {},
  }
}

export function loadProgress(): UserProgress {
  if (typeof window === "undefined") return getDefaultProgress()
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : getDefaultProgress()
  } catch {
    return getDefaultProgress()
  }
}

export function saveProgress(progress: UserProgress): void {
  if (typeof window === "undefined") return
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
}

export function markTaskComplete(
  progress: UserProgress,
  taskId: string
): UserProgress {
  const today = getTodayKey()
  const week = getWeek(progress.currentPhase, progress.currentWeek)
  const allTaskIds = week?.tasks.map((t) => t.id) ?? []

  const existing = progress.days[today] ?? {
    date: today,
    phase: progress.currentPhase,
    week: progress.currentWeek,
    completedTaskIds: [],
    allComplete: false,
  }

  const completedTaskIds = existing.completedTaskIds.includes(taskId)
    ? existing.completedTaskIds
    : [...existing.completedTaskIds, taskId]

  const allComplete = allTaskIds.every((id) => completedTaskIds.includes(id))

  const updatedDay: DayProgress = { ...existing, completedTaskIds, allComplete }

  let streak = progress.streak
  let totalDaysComplete = progress.totalDaysComplete

  if (allComplete && !existing.allComplete) {
    totalDaysComplete += 1
    streak = calculateStreak({
      ...progress,
      days: { ...progress.days, [today]: updatedDay },
    })
  }

  return {
    ...progress,
    streak,
    longestStreak: Math.max(progress.longestStreak, streak),
    totalDaysComplete,
    days: { ...progress.days, [today]: updatedDay },
  }
}

export function markTaskIncomplete(
  progress: UserProgress,
  taskId: string
): UserProgress {
  const today = getTodayKey()
  const existing = progress.days[today]
  if (!existing) return progress

  const completedTaskIds = existing.completedTaskIds.filter((id) => id !== taskId)
  const updatedDay = { ...existing, completedTaskIds, allComplete: false }

  return {
    ...progress,
    days: { ...progress.days, [today]: updatedDay },
  }
}

export function advanceWeek(progress: UserProgress): UserProgress {
  const phase = CURRICULUM.find((p) => p.id === progress.currentPhase)
  if (!phase) return progress

  if (progress.currentWeek < phase.weeks.length) {
    return { ...progress, currentWeek: progress.currentWeek + 1 }
  }

  const nextPhase = CURRICULUM.find((p) => p.id === progress.currentPhase + 1)
  if (nextPhase) {
    return { ...progress, currentPhase: progress.currentPhase + 1, currentWeek: 1 }
  }

  return progress
}

function calculateStreak(progress: UserProgress): number {
  let streak = 0
  const date = new Date()

  while (true) {
    const key = date.toISOString().split("T")[0]
    if (progress.days[key]?.allComplete) {
      streak++
      date.setDate(date.getDate() - 1)
    } else {
      break
    }
  }

  return streak
}

export function getCompletionRate(progress: UserProgress): number {
  const phase = CURRICULUM.find((p) => p.id === progress.currentPhase)
  if (!phase) return 0
  const totalWeeks = phase.weeks.length
  return Math.round(((progress.currentWeek - 1) / totalWeeks) * 100)
}

export function getLastNDays(n: number): string[] {
  const days: string[] = []
  const date = new Date()
  for (let i = 0; i < n; i++) {
    days.push(date.toISOString().split("T")[0])
    date.setDate(date.getDate() - 1)
  }
  return days // newest first
}
