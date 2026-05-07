"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Calendar, Map } from "lucide-react"
import { cn } from "@/lib/utils"

const links = [
  { href: "/", label: "Today", icon: null, exact: true },
  { href: "/roadmap", label: "Roadmap", icon: Map, exact: false },
  { href: "/history", label: "History", icon: Calendar, exact: false },
]

export function Nav() {
  const pathname = usePathname()

  return (
    <nav className="border-b border-border">
      <div className="max-w-170 mx-auto px-6 py-4 flex items-center justify-between">
        <span className="font-mono text-[13px] text-text-tertiary tracking-[0.04em]">
          js-tracker
        </span>
        <div className="flex items-center gap-6">
          {links.map(({ href, label, icon: Icon, exact }) => {
            const isActive = exact ? pathname === href : pathname.startsWith(href)
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  "flex items-center gap-1.5 font-display text-[14px] transition-colors",
                  isActive
                    ? "text-text-primary font-medium"
                    : "text-text-secondary hover:text-text-primary"
                )}
              >
                {Icon && <Icon size={14} />}
                {label}
              </Link>
            )
          })}
        </div>
      </div>
    </nav>
  )
}
