"use client"

import { useState, useEffect } from "react"
import { ChevronRight } from "lucide-react"
import {
  loadProgress,
  saveProgress,
  markTaskComplete,
  markTaskIncomplete,
  advanceWeek,
  getTodayKey,
} from "@/lib/progress"
import { getTodayTasks, getPhase } from "@/lib/curriculum"
import { UserProgress } from "@/lib/types"
import { StreakBadge } from "./StreakBadge"
import { PhaseProgress } from "./PhaseProgress"
import { TaskCard } from "./TaskCard"

export function TodayView() {
  const [progress, setProgress] = useState<UserProgress | null>(null)
  const today = getTodayKey()

  useEffect(() => {
    setProgress(loadProgress())
  }, [])

  if (!progress) {
    return <div className="min-h-[60vh] bg-bg" />
  }

  const todayProgress = progress.days[today]
  const completedIds = todayProgress?.completedTaskIds ?? []
  const allComplete = todayProgress?.allComplete ?? false
  const completedCount = completedIds.length
  const tasks = getTodayTasks(progress.currentPhase, progress.currentWeek)
  const phase = getPhase(progress.currentPhase)

  function handleToggle(taskId: string) {
    if (!progress) return
    const isComplete = progress.days[today]?.completedTaskIds.includes(taskId)
    const updated = isComplete
      ? markTaskIncomplete(progress, taskId)
      : markTaskComplete(progress, taskId)
    saveProgress(updated)
    setProgress(updated)
  }

  function handleAdvanceWeek() {
    if (!progress) return
    const updated = advanceWeek(progress)
    saveProgress(updated)
    setProgress(updated)
  }

  return (
    <div className="space-y-6">
      {/* Header row */}
      <div className="flex items-center justify-between">
        <span className="font-mono text-[13px] text-text-tertiary">{today}</span>
        <StreakBadge streak={progress.streak} />
      </div>

      {/* Phase progress */}
      <PhaseProgress
        currentPhase={progress.currentPhase}
        currentWeek={progress.currentWeek}
      />

      {phase && (
        <p className="font-display text-[13px] text-text-tertiary leading-relaxed">
          {phase.description}
        </p>
      )}

      <hr className="border-border" />

      {/* Task cards */}
      <div className="space-y-3">
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            isComplete={completedIds.includes(task.id)}
            onToggle={handleToggle}
          />
        ))}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-2">
        <span className="font-mono text-[13px] text-text-tertiary">
          {completedCount} of {tasks.length} tasks done today
        </span>
        {allComplete && (
          <button
            onClick={handleAdvanceWeek}
            className="flex items-center gap-1.5 font-display text-[14px] font-medium text-text-primary hover:text-code transition-colors"
          >
            Advance to next week
            <ChevronRight size={14} />
          </button>
        )}
      </div>
    </div>
  )
}
