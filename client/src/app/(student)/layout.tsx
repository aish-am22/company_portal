import { StudentSidebar } from "@/src/components/layout/student-sidebar"
import { PageShell } from "@/src/components/layout/page-shell"

export default function StudentLayout({ children }: { children: React.ReactNode }) {
  return (
    <PageShell sidebar={<StudentSidebar />}>
      {children}
    </PageShell>
  )
}
