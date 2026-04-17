import { RecruiterSidebar } from "@/src/components/layout/sidebar"
import { PageShell } from "@/src/components/layout/page-shell"

export default function RecruiterLayout({ children }: { children: React.ReactNode }) {
  return (
    <PageShell sidebar={<RecruiterSidebar />}>
      {children}
    </PageShell>
  )
}
