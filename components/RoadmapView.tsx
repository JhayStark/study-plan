"use client"

import { useState, useEffect } from "react"
import { ChevronRight } from "lucide-react"
import { loadProgress } from "@/lib/progress"
import { CURRICULUM } from "@/lib/curriculum"
import { UserProgress } from "@/lib/types"
import { WeekCard } from "./WeekCard"
import { cn } from "@/lib/utils"

export function RoadmapView() {
  const [progress, setProgress] = useState<UserProgress | null>(null)
  const [openPhaseId, setOpenPhaseId] = useState<number>(1)

  useEffect(() => {
    const p = loadProgress()
    setProgress(p)
    setOpenPhaseId(p.currentPhase)
  }, [])

  if (!progress) {
    return <div className="min-h-[60vh] bg-bg" />
  }

  function isWeekCompleted(phaseId: number, weekNumber: number): boolean {
    if (!progress) return false
    if (phaseId < progress.currentPhase) return true
    if (phaseId === progress.currentPhase) return weekNumber < progress.currentWeek
    return false
  }

  function isWeekCurrent(phaseId: number, weekNumber: number): boolean {
    if (!progress) return false
    return phaseId === progress.currentPhase && weekNumber === progress.currentWeek
  }

  return (
    <div className="space-y-2">
      <h1 className="font-display text-[32px] font-semibold text-text-primary mb-6">
        Roadmap
      </h1>

      {CURRICULUM.map((phase) => {
        const isOpen = openPhaseId === phase.id
        const isCurrent = phase.id === progress.currentPhase
        const isCompleted = phase.id < progress.currentPhase

        return (
          <div
            key={phase.id}
            className={cn(
              "border border-border rounded-lg overflow-hidden",
              isCurrent && "border-border-strong"
            )}
          >
            {/* Phase header */}
            <button
              onClick={() => setOpenPhaseId(isOpen ? -1 : phase.id)}
              className={cn(
                "w-full flex items-center gap-4 px-5 py-4 text-left transition-colors",
                isCurrent ? "bg-surface-2" : "bg-surface hover:bg-surface-2"
              )}
            >
              <span className="font-mono text-[48px] font-medium text-border-strong leading-none w-14 shrink-0">
                0{phase.id}
              </span>
              <div className="flex-1 min-w-0">
                <div className="flex items-baseline gap-3">
                  <span
                    className={cn(
                      "font-display font-semibold text-[18px]",
                      isCompleted ? "text-text-secondary" : "text-text-primary"
                    )}
                  >
                    {phase.title}
                  </span>
                  {isCurrent && (
                    <span className="font-mono text-[11px] text-code bg-code-muted px-2 py-0.5 rounded">
                      current
                    </span>
                  )}
                  {isCompleted && (
                    <span className="font-mono text-[11px] text-text-tertiary">
                      complete
                    </span>
                  )}
                </div>
                <span className="font-mono text-[12px] text-text-tertiary">
                  {phase.duration} · {phase.months}
                </span>
              </div>
              <ChevronRight
                size={16}
                className={cn(
                  "text-text-tertiary shrink-0 transition-transform",
                  isOpen && "rotate-90"
                )}
              />
            </button>

            {/* Week list */}
            {isOpen && (
              <div className="border-t border-border divide-y divide-border">
                {phase.weeks.map((week) => (
                  <WeekCard
                    key={week.weekNumber}
                    weekNumber={week.weekNumber}
                    title={week.title}
                    focus={week.focus}
                    isCompleted={isWeekCompleted(phase.id, week.weekNumber)}
                    isCurrent={isWeekCurrent(phase.id, week.weekNumber)}
                  />
                ))}
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
