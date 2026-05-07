"use client"

import { getLastNDays } from "@/lib/progress"
import { cn } from "@/lib/utils"

interface CalendarGridProps {
  days: Record<string, { allComplete: boolean }>
  todayKey: string
}

const DAY_LABELS = ["M", "T", "W", "T", "F", "S", "S"]

export function CalendarGrid({ days, todayKey }: CalendarGridProps) {
  // Get last 30 days, oldest first
  const dateKeys = getLastNDays(30).reverse()

  // Find the day-of-week of the first date (0=Sun, pad to start on Monday)
  const firstDate = new Date(dateKeys[0] + "T00:00:00")
  const firstDow = firstDate.getDay() // 0=Sun...6=Sat
  // Convert to Mon-based index (Mon=0...Sun=6)
  const padCount = firstDow === 0 ? 6 : firstDow - 1

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-7 gap-1">
        {DAY_LABELS.map((d, i) => (
          <span
            key={i}
            className="font-mono text-[11px] text-text-tertiary text-center"
          >
            {d}
          </span>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {Array.from({ length: padCount }).map((_, i) => (
          <div key={`pad-${i}`} className="w-[18px] h-[18px]" />
        ))}
        {dateKeys.map((key) => {
          const isComplete = days[key]?.allComplete ?? false
          const isToday = key === todayKey
          return (
            <div
              key={key}
              title={key}
              className={cn(
                "w-[18px] h-[18px] rounded-sm",
                isComplete ? "bg-code opacity-90" : "bg-surface-2",
                isToday && "outline outline-1 outline-text-secondary outline-offset-1"
              )}
            />
          )
        })}
      </div>
    </div>
  )
}
