import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card"
import { Button } from "@/src/components/ui/button"
import { Input } from "@/src/components/ui/input"
import { Badge } from "@/src/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/src/components/ui/avatar"
import { Search, Star, Filter, Download, Users, UserPlus, CalendarCheck, Award } from "lucide-react"

const candidates = [
  { id: "c1", name: "Alex Johnson", role: "Senior Frontend Engineer", stage: "Interview", rating: 4, source: "LinkedIn", date: "Jan 15, 2025", avatar: "" },
  { id: "c2", name: "Priya Sharma", role: "Product Manager", stage: "Offer", rating: 5, source: "Referral", date: "Jan 14, 2025", avatar: "" },
  { id: "c3", name: "Marcus Lee", role: "Data Scientist", stage: "Screening", rating: 3, source: "Indeed", date: "Jan 13, 2025", avatar: "" },
  { id: "c4", name: "Sofia Rodriguez", role: "UX Designer", stage: "Applied", rating: 3, source: "Company Website", date: "Jan 12, 2025", avatar: "" },
  { id: "c5", name: "James Kim", role: "Backend Engineer", stage: "Technical", rating: 4, source: "LinkedIn", date: "Jan 11, 2025", avatar: "" },
  { id: "c6", name: "Nina Patel", role: "Senior Frontend Engineer", stage: "Applied", rating: 2, source: "Indeed", date: "Jan 10, 2025", avatar: "" },
  { id: "c7", name: "Tom Wilson", role: "DevOps Engineer", stage: "Rejected", rating: 2, source: "LinkedIn", date: "Jan 9, 2025", avatar: "" },
  { id: "c8", name: "Elena Castro", role: "Product Manager", stage: "Interview", rating: 4, source: "Referral", date: "Jan 8, 2025", avatar: "" },
  { id: "c9", name: "David Nguyen", role: "Data Scientist", stage: "Screening", rating: 3, source: "Company Website", date: "Jan 7, 2025", avatar: "" },
  { id: "c10", name: "Rachel Green", role: "Marketing Manager", stage: "Offer", rating: 5, source: "LinkedIn", date: "Jan 6, 2025", avatar: "" },
]

const stageVariant: Record<string, "default" | "secondary" | "success" | "warning" | "destructive" | "outline"> = {
  Applied: "outline",
  Screening: "secondary",
  Interview: "default",
  Technical: "warning",
  Offer: "success",
  Rejected: "destructive",
}

const stageColor: Record<string, string> = {
  Applied: "text-gray-600",
  Screening: "text-blue-600",
  Interview: "text-indigo-600",
  Technical: "text-amber-600",
  Offer: "text-green-600",
  Rejected: "text-red-600",
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={`w-3.5 h-3.5 ${i <= rating ? "fill-amber-400 text-amber-400" : "text-gray-200"}`}
        />
      ))}
    </div>
  )
}

export default function CandidatesPage() {
  const stats = [
    { label: "Total Candidates", value: "1,847", icon: Users, color: "text-indigo-600 bg-indigo-50" },
    { label: "New This Week", value: "143", icon: UserPlus, color: "text-green-600 bg-green-50" },
    { label: "In Interview", value: "28", icon: CalendarCheck, color: "text-blue-600 bg-blue-50" },
    { label: "Offered", value: "8", icon: Award, color: "text-amber-600 bg-amber-50" },
  ]

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Candidates</h1>
          <p className="text-sm text-gray-500 mt-1">Track and manage all your applicants</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="gap-2">
            <Download className="w-4 h-4" />
            Export
          </Button>
          <Button variant="gradient" size="sm" className="gap-2">
            <Filter className="w-4 h-4" />
            Add Filters
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((s) => (
          <Card key={s.label} className="border border-gray-100 shadow-sm">
            <CardContent className="p-4 flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${s.color}`}>
                <s.icon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{s.value}</p>
                <p className="text-xs text-gray-500">{s.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Filters */}
      <Card className="border border-gray-100 shadow-sm">
        <CardContent className="p-4">
          <div className="flex flex-wrap gap-3">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input placeholder="Search candidates by name or role..." className="pl-9" />
            </div>
            <select className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500">
              <option value="">All Stages</option>
              <option>Applied</option>
              <option>Screening</option>
              <option>Interview</option>
              <option>Technical</option>
              <option>Offer</option>
              <option>Rejected</option>
            </select>
            <select className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500">
              <option value="">All Sources</option>
              <option>LinkedIn</option>
              <option>Indeed</option>
              <option>Referral</option>
              <option>Company Website</option>
            </select>
            <select className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500">
              <option value="">All Jobs</option>
              <option>Senior Frontend Engineer</option>
              <option>Product Manager</option>
              <option>Data Scientist</option>
            </select>
          </div>
        </CardContent>
      </Card>

      {/* Table */}
      <Card className="border border-gray-100 shadow-sm overflow-hidden">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="text-left text-xs text-gray-500 font-semibold px-6 py-3 uppercase tracking-wide">Candidate</th>
                  <th className="text-left text-xs text-gray-500 font-semibold px-4 py-3 uppercase tracking-wide">Role Applied</th>
                  <th className="text-left text-xs text-gray-500 font-semibold px-4 py-3 uppercase tracking-wide">Stage</th>
                  <th className="text-left text-xs text-gray-500 font-semibold px-4 py-3 uppercase tracking-wide">Rating</th>
                  <th className="text-left text-xs text-gray-500 font-semibold px-4 py-3 uppercase tracking-wide">Source</th>
                  <th className="text-left text-xs text-gray-500 font-semibold px-4 py-3 uppercase tracking-wide">Applied</th>
                  <th className="text-left text-xs text-gray-500 font-semibold px-4 py-3 uppercase tracking-wide">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {candidates.map((c) => (
                  <tr key={c.id} className="hover:bg-gray-50/70 transition-colors group">
                    <td className="px-6 py-3.5">
                      <div className="flex items-center gap-3">
                        <Avatar className="w-9 h-9">
                          <AvatarImage src={c.avatar} />
                          <AvatarFallback className="bg-indigo-100 text-indigo-700 text-sm font-semibold">
                            {c.name.split(" ").map((n) => n[0]).join("")}
                          </AvatarFallback>
                        </Avatar>
                        <Link href={`/candidates/${c.id}`} className="text-sm font-semibold text-gray-900 hover:text-indigo-600 transition-colors">
                          {c.name}
                        </Link>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-sm text-gray-600">{c.role}</td>
                    <td className="px-4 py-3.5">
                      <Badge variant={stageVariant[c.stage]} className={`text-xs ${stageColor[c.stage]}`}>
                        {c.stage}
                      </Badge>
                    </td>
                    <td className="px-4 py-3.5">
                      <StarRating rating={c.rating} />
                    </td>
                    <td className="px-4 py-3.5 text-sm text-gray-500">{c.source}</td>
                    <td className="px-4 py-3.5 text-sm text-gray-400">{c.date}</td>
                    <td className="px-4 py-3.5">
                      <Link href={`/candidates/${c.id}`}>
                        <Button variant="ghost" size="sm" className="text-xs text-indigo-600 hover:text-indigo-700 h-7">
                          View Profile →
                        </Button>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between px-6 py-4 border-t border-gray-100">
            <p className="text-sm text-gray-500">Showing <span className="font-medium text-gray-700">1–10</span> of <span className="font-medium text-gray-700">1,847</span> candidates</p>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" disabled>Previous</Button>
              <Button variant="outline" size="sm">Next</Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
