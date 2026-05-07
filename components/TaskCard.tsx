"use client"

import { useState } from "react"
import { Check, ChevronRight, ExternalLink } from "lucide-react"
import { DailyTask, TaskType } from "@/lib/types"
import { cn } from "@/lib/utils"

const TYPE_STYLES: Record<
  TaskType,
  { border: string; badge: string; badgeText: string }
> = {
  read: {
    border: "border-l-read",
    badge: "bg-read-muted text-read",
    badgeText: "H1",
  },
  code: {
    border: "border-l-code",
    badge: "bg-code-muted text-code",
    badgeText: "H2",
  },
  build: {
    border: "border-l-build",
    badge: "bg-build-muted text-build",
    badgeText: "H3",
  },
}

interface TaskCardProps {
  task: DailyTask
  isComplete: boolean
  onToggle: (taskId: string) => void
}

export function TaskCard({ task, isComplete, onToggle }: TaskCardProps) {
  const [expanded, setExpanded] = useState(false)
  const [completing, setCompleting] = useState(false)
  const styles = TYPE_STYLES[task.type]

  function handleToggle() {
    if (!isComplete) {
      setCompleting(true)
      setTimeout(() => setCompleting(false), 200)
    }
    onToggle(task.id)
  }

  return (
    <div
      className={cn(
        "bg-surface border border-border border-l-4 rounded-md p-5 transition-colors duration-500",
        styles.border,
        isComplete && "bg-code-muted/20 border-code-border",
        completing && "scale-[1.02]"
      )}
      style={{ transition: completing ? "transform 0.2s ease" : undefined }}
    >
      <div className="flex items-start gap-3">
        <span
          className={cn(
            "font-mono text-[11px] font-medium px-2 py-0.5 rounded shrink-0 mt-0.5",
            styles.badge
          )}
        >
          {styles.badgeText}
        </span>

        <div className="flex-1 min-w-0">
          <button
            onClick={() => setExpanded(!expanded)}
            className="flex items-center gap-1.5 text-left w-full group"
          >
            <span
              className={cn(
                "font-display font-medium text-[15px] leading-snug",
                isComplete ? "text-text-secondary" : "text-text-primary"
              )}
            >
              {task.title}
            </span>
            <ChevronRight
              size={14}
              className={cn(
                "text-text-tertiary shrink-0 transition-transform",
                expanded && "rotate-90"
              )}
            />
          </button>

          {expanded && (
            <p className="mt-2 text-text-secondary text-[14px] leading-relaxed font-display">
              {task.description}
            </p>
          )}

          {expanded && task.resourceUrl && (
            <a
              href={task.resourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 font-mono text-[12px] text-text-tertiary hover:text-text-secondary transition-colors"
            >
              <ExternalLink size={12} />
              {task.resource}
            </a>
          )}
        </div>

        <button
          onClick={handleToggle}
          className={cn(
            "shrink-0 w-7 h-7 rounded flex items-center justify-center transition-all duration-200",
            isComplete
              ? "bg-code text-bg"
              : "border border-border-strong text-transparent hover:border-text-tertiary"
          )}
          aria-label={isComplete ? "Mark incomplete" : "Mark complete"}
        >
          <Check size={14} />
        </button>
      </div>
    </div>
  )
}
