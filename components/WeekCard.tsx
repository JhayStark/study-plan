import { Check, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"

interface WeekCardProps {
  weekNumber: number
  title: string
  focus: string
  isCompleted: boolean
  isCurrent: boolean
}

export function WeekCard({
  weekNumber,
  title,
  focus,
  isCompleted,
  isCurrent,
}: WeekCardProps) {
  return (
    <div
      className={cn(
        "flex items-center gap-4 px-4 py-3 border-l-2 transition-colors",
        isCurrent
          ? "bg-surface-2 border-l-text-secondary"
          : "bg-surface border-l-transparent"
      )}
    >
      <span className="font-mono text-[12px] text-text-tertiary w-6 shrink-0">
        {weekNumber}
      </span>
      <div className="flex-1 min-w-0">
        <p
          className={cn(
            "font-display text-[14px]",
            isCompleted
              ? "text-text-secondary"
              : isCurrent
                ? "text-text-primary font-medium"
                : "text-text-secondary"
          )}
        >
          {title}
        </p>
        {isCurrent && (
          <p className="font-mono text-[11px] text-text-tertiary mt-0.5">{focus}</p>
        )}
      </div>
      <div className="shrink-0">
        {isCompleted ? (
          <Check size={14} className="text-code" />
        ) : isCurrent ? (
          <ChevronRight size={14} className="text-text-tertiary" />
        ) : null}
      </div>
    </div>
  )
}
