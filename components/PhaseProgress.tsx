import { getPhase } from "@/lib/curriculum"

interface PhaseProgressProps {
  currentPhase: number
  currentWeek: number
}

export function PhaseProgress({ currentPhase, currentWeek }: PhaseProgressProps) {
  const phase = getPhase(currentPhase)
  if (!phase) return null

  const totalWeeks = phase.weeks.length
  const percentage = Math.round(((currentWeek - 1) / totalWeeks) * 100)

  return (
    <div className="space-y-2">
      <div className="flex items-baseline justify-between">
        <span className="font-display font-medium text-text-primary">
          Phase {phase.id} — {phase.title}
        </span>
        <span className="font-mono text-[12px] text-text-tertiary">
          {phase.months}
        </span>
      </div>
      <div className="flex items-center gap-3">
        <div className="flex-1 h-[3px] rounded-full bg-border">
          <div
            className="h-[3px] rounded-full bg-text-primary transition-[width] duration-500"
            style={{ width: `${percentage}%` }}
          />
        </div>
        <span className="font-mono text-[12px] text-text-tertiary shrink-0">
          Week {currentWeek} of {totalWeeks} · {percentage}%
        </span>
      </div>
    </div>
  )
}
