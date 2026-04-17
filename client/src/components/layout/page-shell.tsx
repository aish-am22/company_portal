import { cn } from "@/src/lib/utils"

interface PageShellProps {
  sidebar: React.ReactNode
  children: React.ReactNode
  className?: string
}

export function PageShell({ sidebar, children, className }: PageShellProps) {
  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      {sidebar}
      <main className={cn("flex-1 ml-64 overflow-y-auto", className)}>
        {children}
      </main>
    </div>
  )
}
