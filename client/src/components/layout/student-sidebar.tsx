"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard,
  Search,
  FileText,
  MessageSquare,
  User,
  Layers,
  Sparkles,
  Settings,
  LogOut,
  GraduationCap,
} from "lucide-react"
import { cn } from "@/src/lib/utils"
import { Avatar, AvatarFallback } from "@/src/components/ui/avatar"

const navItems = [
  { href: "/student/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/student/jobs", label: "Browse Jobs", icon: Search },
  { href: "/student/applications", label: "My Applications", icon: FileText },
  { href: "/student/messages", label: "Messages", icon: MessageSquare },
  { href: "/student/profile", label: "Profile", icon: User },
  { href: "/student/portfolio", label: "Portfolio", icon: Layers },
  { href: "/student/resume-ai", label: "Resume AI", icon: Sparkles },
  { href: "/student/settings", label: "Settings", icon: Settings },
]

export function StudentSidebar() {
  const pathname = usePathname()

  return (
    <aside className="flex h-screen w-64 flex-col bg-slate-900 text-slate-100 fixed left-0 top-0 z-40">
      {/* Logo */}
      <div className="flex items-center gap-2 px-6 py-5 border-b border-slate-700/50">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-purple-500 to-indigo-600">
          <GraduationCap className="h-4 w-4 text-white" />
        </div>
        <span className="text-lg font-bold text-white">TalentBridge</span>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-0.5">
        {navItems.map(({ href, label, icon: Icon }) => {
          const active = pathname === href || pathname.startsWith(href + "/")
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                active
                  ? "bg-purple-600 text-white"
                  : "text-slate-400 hover:bg-slate-800 hover:text-slate-100"
              )}
            >
              <Icon className="h-4 w-4 shrink-0" />
              {label}
            </Link>
          )
        })}
      </nav>

      {/* User */}
      <div className="border-t border-slate-700/50 p-4">
        <div className="flex items-center gap-3">
          <Avatar className="h-8 w-8">
            <AvatarFallback className="bg-purple-600 text-white text-xs">AJ</AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-slate-100 truncate">Alex Johnson</p>
            <p className="text-xs text-slate-400 truncate">CS Senior</p>
          </div>
          <button className="text-slate-400 hover:text-slate-100">
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </aside>
  )
}
