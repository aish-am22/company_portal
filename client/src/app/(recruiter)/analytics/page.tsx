import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card"
import { Badge } from "@/src/components/ui/badge"
import { TrendingUp, Users, CalendarCheck, Award, Clock, ArrowUpRight, ArrowDownRight } from "lucide-react"

const metrics = [
  { label: "Candidates Sourced", value: "2,341", delta: "+18%", positive: true, icon: Users, color: "text-indigo-600 bg-indigo-50" },
  { label: "Interviews Conducted", value: "184", delta: "+12%", positive: true, icon: CalendarCheck, color: "text-blue-600 bg-blue-50" },
  { label: "Offers Extended", value: "32", delta: "-4%", positive: false, icon: Award, color: "text-green-600 bg-green-50" },
  { label: "Avg Time to Hire", value: "23 days", delta: "-3 days", positive: true, icon: Clock, color: "text-purple-600 bg-purple-50" },
]

const funnel = [
  { stage: "Applied", count: 2341, rate: "100%", color: "bg-indigo-500" },
  { stage: "Screened", count: 892, rate: "38%", color: "bg-blue-500" },
  { stage: "Phone Screen", count: 421, rate: "47%", color: "bg-purple-500" },
  { stage: "Interview", count: 184, rate: "44%", color: "bg-violet-500" },
  { stage: "Offer", count: 32, rate: "17%", color: "bg-amber-500" },
  { stage: "Hired", count: 21, rate: "66%", color: "bg-green-500" },
]

const appOverTime = [
  { month: "Aug", count: 145 },
  { month: "Sep", count: 198 },
  { month: "Oct", count: 167 },
  { month: "Nov", count: 220 },
  { month: "Dec", count: 183 },
  { month: "Jan", count: 248 },
  { month: "Feb", count: 312 },
]

const sources = [
  { name: "LinkedIn", pct: 42, count: 984, color: "bg-blue-600" },
  { name: "Indeed", pct: 24, count: 562, color: "bg-indigo-500" },
  { name: "Referral", pct: 18, count: 421, color: "bg-purple-500" },
  { name: "Company Website", pct: 11, count: 258, color: "bg-violet-400" },
  { name: "Other", pct: 5, count: 116, color: "bg-gray-400" },
]

const deptBreakdown = [
  { dept: "Engineering", openRoles: 8, candidates: 892, hired: 6, avgDays: 28 },
  { dept: "Product", openRoles: 3, candidates: 312, hired: 3, avgDays: 21 },
  { dept: "Design", openRoles: 2, candidates: 198, hired: 2, avgDays: 18 },
  { dept: "Data", openRoles: 4, candidates: 421, hired: 4, avgDays: 25 },
  { dept: "Marketing", openRoles: 2, candidates: 167, hired: 2, avgDays: 16 },
  { dept: "Sales", openRoles: 5, candidates: 351, hired: 4, avgDays: 19 },
]

export default function AnalyticsPage() {
  const maxBar = Math.max(...appOverTime.map((a) => a.count))

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Analytics</h1>
          <p className="text-sm text-gray-500 mt-1">Track your hiring performance and trends</p>
        </div>
        <div className="flex items-center gap-2">
          <select className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500">
            <option>Last 30 days</option>
            <option>Last 60 days</option>
            <option>Last 90 days</option>
            <option>This year</option>
          </select>
        </div>
      </div>

      {/* Metric cards */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        {metrics.map((m) => (
          <Card key={m.label} className="border border-gray-100 shadow-sm">
            <CardContent className="p-5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs text-gray-500 font-medium">{m.label}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{m.value}</p>
                  <div className="flex items-center gap-1 mt-1.5">
                    {m.positive ? (
                      <ArrowUpRight className="w-3.5 h-3.5 text-green-500" />
                    ) : (
                      <ArrowDownRight className="w-3.5 h-3.5 text-red-400" />
                    )}
                    <span className={`text-xs font-medium ${m.positive ? "text-green-600" : "text-red-500"}`}>
                      {m.delta} vs last period
                    </span>
                  </div>
                </div>
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${m.color}`}>
                  <m.icon className="w-4.5 h-4.5" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Hiring Funnel */}
        <Card className="border border-gray-100 shadow-sm">
          <CardHeader>
            <CardTitle className="text-base font-semibold">Hiring Funnel</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {funnel.map((f, i) => (
              <div key={f.stage}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-gray-700 font-medium">{f.stage}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-400">{f.rate} pass rate</span>
                    <span className="text-sm font-bold text-gray-900 w-12 text-right">{f.count.toLocaleString()}</span>
                  </div>
                </div>
                <div className="h-7 bg-gray-100 rounded-lg overflow-hidden">
                  <div
                    className={`h-full ${f.color} rounded-lg transition-all flex items-center px-2`}
                    style={{ width: `${(f.count / funnel[0].count) * 100}%` }}
                  >
                    <span className="text-white text-xs font-medium whitespace-nowrap">{f.stage}</span>
                  </div>
                </div>
                {i < funnel.length - 1 && (
                  <div className="flex justify-end mt-1">
                    <span className="text-xs text-gray-400 flex items-center gap-0.5">
                      <ArrowDownRight className="w-3 h-3" />
                      {Math.round((funnel[i + 1].count / f.count) * 100)}% continue
                    </span>
                  </div>
                )}
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Applications Over Time */}
        <Card className="border border-gray-100 shadow-sm">
          <CardHeader>
            <CardTitle className="text-base font-semibold">Applications Over Time</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-end justify-between gap-2 h-48 pt-4">
              {appOverTime.map((a) => (
                <div key={a.month} className="flex-1 flex flex-col items-center gap-1">
                  <span className="text-xs font-medium text-gray-600">{a.count}</span>
                  <div className="w-full relative">
                    <div
                      className="w-full bg-gradient-to-t from-indigo-600 to-indigo-400 rounded-t-md hover:from-indigo-700 hover:to-indigo-500 transition-colors"
                      style={{ height: `${(a.count / maxBar) * 140}px` }}
                    />
                  </div>
                  <span className="text-xs text-gray-400">{a.month}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-3 border-t border-gray-100 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-green-500" />
              <span className="text-xs text-green-600 font-medium">+36% growth</span>
              <span className="text-xs text-gray-400">vs same period last year</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Source Breakdown */}
        <Card className="border border-gray-100 shadow-sm">
          <CardHeader>
            <CardTitle className="text-base font-semibold">Source Breakdown</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {sources.map((s) => (
              <div key={s.name}>
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full ${s.color}`} />
                    <span className="text-sm text-gray-700">{s.name}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-gray-400">{s.count} candidates</span>
                    <span className="text-sm font-bold text-gray-900 w-8 text-right">{s.pct}%</span>
                  </div>
                </div>
                <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${s.color} rounded-full`}
                    style={{ width: `${s.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Department Breakdown */}
        <Card className="border border-gray-100 shadow-sm">
          <CardHeader>
            <CardTitle className="text-base font-semibold">Department Breakdown</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <table className="w-full">
              <thead className="bg-gray-50 border-y border-gray-100">
                <tr>
                  <th className="text-left text-xs text-gray-500 font-semibold px-5 py-2.5 uppercase tracking-wide">Dept</th>
                  <th className="text-right text-xs text-gray-500 font-semibold px-3 py-2.5 uppercase tracking-wide">Open</th>
                  <th className="text-right text-xs text-gray-500 font-semibold px-3 py-2.5 uppercase tracking-wide">Candidates</th>
                  <th className="text-right text-xs text-gray-500 font-semibold px-3 py-2.5 uppercase tracking-wide">Hired</th>
                  <th className="text-right text-xs text-gray-500 font-semibold px-5 py-2.5 uppercase tracking-wide">Avg Days</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {deptBreakdown.map((d) => (
                  <tr key={d.dept} className="hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-3 text-sm font-medium text-gray-900">{d.dept}</td>
                    <td className="px-3 py-3 text-sm text-gray-600 text-right">{d.openRoles}</td>
                    <td className="px-3 py-3 text-sm text-gray-600 text-right">{d.candidates}</td>
                    <td className="px-3 py-3 text-right">
                      <Badge variant="success" className="text-xs ml-auto">{d.hired}</Badge>
                    </td>
                    <td className="px-5 py-3 text-sm text-gray-600 text-right">{d.avgDays}d</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
