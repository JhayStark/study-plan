"use client"

import { useState, useEffect } from "react"
import { loadProgress, getTodayKey } from "@/lib/progress"
import { UserProgress } from "@/lib/types"
import { StreakBadge } from "./StreakBadge"
import { CalendarGrid } from "./CalendarGrid"

function StatCard({ label, value }: { label: string; value: number }) {
  return (
    <div className="bg-surface border border-border rounded-md p-4">
      <p className="font-mono text-[32px] font-medium text-text-primary leading-none">
        {value}
      </p>
      <p className="font-mono text-[12px] text-text-tertiary mt-1">{label}</p>
    </div>
  )
}

export function HistoryView() {
  const [progress, setProgress] = useState<UserProgress | null>(null)
  const todayKey = getTodayKey()

  useEffect(() => {
    setProgress(loadProgress())
  }, [])

  if (!progress) {
    return <div className="min-h-[60vh] bg-bg" />
  }

  return (
    <div className="space-y-8">
      <h1 className="font-display text-[32px] font-semibold text-text-primary">
        History
      </h1>

      {/* Stat cards */}
      <div className="grid grid-cols-3 gap-4">
        <StatCard label="Current Streak" value={progress.streak} />
        <StatCard label="Longest Streak" value={progress.longestStreak} />
        <StatCard label="Days Complete" value={progress.totalDaysComplete} />
      </div>

      {/* Streak badge */}
      <div>
        <StreakBadge streak={progress.streak} />
      </div>

      {/* Calendar */}
      <div className="space-y-3">
        <h2 className="font-display font-medium text-[15px] text-text-secondary">
          Last 30 days
        </h2>
        <CalendarGrid days={progress.days} todayKey={todayKey} />
      </div>
    </div>
  )
}
