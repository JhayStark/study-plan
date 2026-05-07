import { Flame } from "lucide-react"

interface StreakBadgeProps {
  streak: number
}

export function StreakBadge({ streak }: StreakBadgeProps) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-streak bg-streak-muted px-4 py-1.5">
      <Flame size={14} className="text-streak" />
      <span className="font-mono text-streak">
        <span className="text-[24px] font-medium leading-none">{streak}</span>
        {" "}
        <span className="text-[13px]">day streak</span>
      </span>
    </div>
  )
}
