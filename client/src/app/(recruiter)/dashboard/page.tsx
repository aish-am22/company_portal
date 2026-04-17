import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card"
import { Button } from "@/src/components/ui/button"
import { Badge } from "@/src/components/ui/badge"
import {
  Briefcase, Users, CalendarCheck, TrendingUp, Plus,
  ArrowUpRight, BarChart2, ClipboardList, Clock, CheckCircle2
} from "lucide-react"

const stats = [
  {
    label: "Total Jobs Active",
    value: "24",
    delta: "+2 this week",
    deltaPositive: true,
    icon: Briefcase,
    color: "bg-indigo-50 text-indigo-600",
  },
  {
    label: "Total Candidates",
    value: "1,847",
    delta: "+143 this week",
    deltaPositive: true,
    icon: Users,
    color: "bg-purple-50 text-purple-600",
  },
  {
    label: "Interviews Scheduled",
    value: "12",
    delta: "this week",
    deltaPositive: true,
    icon: CalendarCheck,
    color: "bg-blue-50 text-blue-600",
  },
  {
    label: "Hire Rate",
    value: "68%",
    delta: "+5% vs last month",
    deltaPositive: true,
    icon: TrendingUp,
    color: "bg-green-50 text-green-600",
  },
]

const recentJobs = [
  { title: "Senior Frontend Engineer", dept: "Engineering", applications: 48, status: "Active", posted: "2 days ago" },
  { title: "Product Manager", dept: "Product", applications: 32, status: "Active", posted: "4 days ago" },
  { title: "Data Scientist", dept: "Data", applications: 21, status: "Active", posted: "1 week ago" },
  { title: "UX Designer", dept: "Design", applications: 15, status: "Draft", posted: "1 week ago" },
  { title: "Backend Engineer", dept: "Engineering", applications: 39, status: "Active", posted: "2 weeks ago" },
]

const pipeline = [
  { stage: "Applied", count: 142, color: "bg-indigo-500", pct: 100 },
  { stage: "Screening", count: 67, color: "bg-blue-500", pct: 47 },
  { stage: "Interview", count: 28, color: "bg-purple-500", pct: 20 },
  { stage: "Offer", count: 8, color: "bg-amber-500", pct: 6 },
  { stage: "Hired", count: 5, color: "bg-green-500", pct: 4 },
]

const quickActions = [
  { label: "Post New Job", icon: Plus, href: "/jobs/create", desc: "Create a new job listing", color: "text-indigo-600 bg-indigo-50" },
  { label: "Review Applications", icon: ClipboardList, href: "/candidates", desc: "Check pending applicants", color: "text-purple-600 bg-purple-50" },
  { label: "Schedule Interviews", icon: CalendarCheck, href: "/pipeline", desc: "Manage your pipeline", color: "text-blue-600 bg-blue-50" },
  { label: "View Analytics", icon: BarChart2, href: "/analytics", desc: "Track your performance", color: "text-green-600 bg-green-50" },
]

export default function RecruiterDashboard() {
  const today = new Date().toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" })

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Good morning, Sarah 👋</h1>
          <p className="text-sm text-gray-500 mt-1">{today}</p>
        </div>
        <Link href="/jobs/create">
          <Button variant="gradient" className="gap-2">
            <Plus className="w-4 h-4" />
            Post a Job
          </Button>
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((s) => (
          <Card key={s.label} className="border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-gray-500 font-medium">{s.label}</p>
                  <p className="text-3xl font-bold text-gray-900 mt-1">{s.value}</p>
                  <div className="flex items-center gap-1 mt-2">
                    <ArrowUpRight className="w-3.5 h-3.5 text-green-500" />
                    <span className="text-xs text-green-600 font-medium">{s.delta}</span>
                  </div>
                </div>
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${s.color}`}>
                  <s.icon className="w-5 h-5" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Jobs + Pipeline */}
      <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">
        {/* Recent Jobs */}
        <Card className="xl:col-span-3 border border-gray-100 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-3">
            <CardTitle className="text-base font-semibold">Recent Job Postings</CardTitle>
            <Link href="/jobs">
              <Button variant="ghost" size="sm" className="text-indigo-600 text-xs">
                View all →
              </Button>
            </Link>
          </CardHeader>
          <CardContent className="p-0">
            <table className="w-full">
              <thead>
                <tr className="border-t border-gray-100">
                  <th className="text-left text-xs text-gray-500 font-medium px-6 py-3">Title</th>
                  <th className="text-left text-xs text-gray-500 font-medium px-3 py-3">Dept</th>
                  <th className="text-left text-xs text-gray-500 font-medium px-3 py-3">Apps</th>
                  <th className="text-left text-xs text-gray-500 font-medium px-3 py-3">Status</th>
                  <th className="text-left text-xs text-gray-500 font-medium px-3 py-3">Posted</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {recentJobs.map((job) => (
                  <tr key={job.title} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-3 text-sm font-medium text-gray-900">{job.title}</td>
                    <td className="px-3 py-3 text-sm text-gray-500">{job.dept}</td>
                    <td className="px-3 py-3 text-sm text-gray-700 font-medium">{job.applications}</td>
                    <td className="px-3 py-3">
                      <Badge variant={job.status === "Active" ? "success" : "secondary"} className="text-xs">
                        {job.status}
                      </Badge>
                    </td>
                    <td className="px-3 py-3 text-xs text-gray-400">{job.posted}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>

        {/* Pipeline Overview */}
        <Card className="xl:col-span-2 border border-gray-100 shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-semibold">Pipeline Overview</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {pipeline.map((p) => (
              <div key={p.stage}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-sm text-gray-700 font-medium">{p.stage}</span>
                  <span className="text-sm font-bold text-gray-900">{p.count}</span>
                </div>
                <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${p.color} transition-all`}
                    style={{ width: `${p.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-base font-semibold text-gray-900 mb-3">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {quickActions.map((action) => (
            <Link key={action.label} href={action.href}>
              <Card className="border border-gray-100 shadow-sm hover:shadow-md hover:border-indigo-200 transition-all cursor-pointer group">
                <CardContent className="p-5 flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${action.color} group-hover:scale-110 transition-transform`}>
                    <action.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">{action.label}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{action.desc}</p>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <Card className="border border-gray-100 shadow-sm">
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-semibold">Recent Activity</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {[
            { icon: Users, color: "bg-indigo-100 text-indigo-600", text: "Alex Johnson applied for Senior Frontend Engineer", time: "10 min ago" },
            { icon: CheckCircle2, color: "bg-green-100 text-green-600", text: "Priya Sharma moved to Interview stage", time: "1 hour ago" },
            { icon: CalendarCheck, color: "bg-blue-100 text-blue-600", text: "Interview scheduled with Marcus Lee for Product Manager", time: "2 hours ago" },
            { icon: Briefcase, color: "bg-purple-100 text-purple-600", text: "UX Designer job posting was published", time: "3 hours ago" },
            { icon: Clock, color: "bg-amber-100 text-amber-600", text: "Offer sent to Jamie Rivera for Data Scientist role", time: "5 hours ago" },
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-3">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${item.color}`}>
                <item.icon className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-gray-700">{item.text}</p>
                <p className="text-xs text-gray-400 mt-0.5">{item.time}</p>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
