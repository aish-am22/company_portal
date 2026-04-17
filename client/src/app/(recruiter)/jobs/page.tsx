import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card"
import { Button } from "@/src/components/ui/button"
import { Input } from "@/src/components/ui/input"
import { Badge } from "@/src/components/ui/badge"
import { Plus, Search, MapPin, Users, Pencil, Eye, ChevronLeft, ChevronRight } from "lucide-react"

const jobs = [
  { title: "Senior Frontend Engineer", dept: "Engineering", location: "San Francisco, CA", applications: 48, status: "Active", posted: "Jan 15, 2025" },
  { title: "Product Manager", dept: "Product", location: "New York, NY", applications: 32, status: "Active", posted: "Jan 13, 2025" },
  { title: "Data Scientist", dept: "Data", location: "Remote", applications: 21, status: "Active", posted: "Jan 10, 2025" },
  { title: "UX Designer", dept: "Design", location: "Austin, TX", applications: 15, status: "Draft", posted: "Jan 10, 2025" },
  { title: "Backend Engineer", dept: "Engineering", location: "Seattle, WA", applications: 39, status: "Active", posted: "Jan 5, 2025" },
  { title: "DevOps Engineer", dept: "Infrastructure", location: "Remote", applications: 12, status: "Active", posted: "Jan 3, 2025" },
  { title: "Marketing Manager", dept: "Marketing", location: "Chicago, IL", applications: 27, status: "Closed", posted: "Dec 28, 2024" },
  { title: "Sales Development Rep", dept: "Sales", location: "Boston, MA", applications: 44, status: "Closed", posted: "Dec 20, 2024" },
]

const statusVariant: Record<string, "success" | "secondary" | "destructive"> = {
  Active: "success",
  Draft: "secondary",
  Closed: "destructive",
}

export default function JobsPage() {
  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Jobs</h1>
          <p className="text-sm text-gray-500 mt-1">Manage all your job postings</p>
        </div>
        <Link href="/jobs/create">
          <Button variant="gradient" className="gap-2">
            <Plus className="w-4 h-4" />
            Post New Job
          </Button>
        </Link>
      </div>

      {/* Stats strip */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Active Jobs", value: "5", color: "text-green-600 bg-green-50" },
          { label: "Draft", value: "1", color: "text-gray-600 bg-gray-50" },
          { label: "Closed", value: "2", color: "text-red-600 bg-red-50" },
        ].map((s) => (
          <div key={s.label} className={`rounded-xl px-4 py-3 flex items-center gap-3 ${s.color}`}>
            <span className="text-2xl font-bold">{s.value}</span>
            <span className="text-sm font-medium">{s.label}</span>
          </div>
        ))}
      </div>

      {/* Filter bar */}
      <Card className="border border-gray-100 shadow-sm">
        <CardContent className="p-4">
          <div className="flex flex-wrap gap-3">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input placeholder="Search jobs..." className="pl-9" />
            </div>
            <select className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 min-w-[140px]">
              <option value="">All Statuses</option>
              <option value="active">Active</option>
              <option value="draft">Draft</option>
              <option value="closed">Closed</option>
            </select>
            <select className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 min-w-[150px]">
              <option value="">All Departments</option>
              <option value="engineering">Engineering</option>
              <option value="product">Product</option>
              <option value="design">Design</option>
              <option value="data">Data</option>
              <option value="marketing">Marketing</option>
              <option value="sales">Sales</option>
            </select>
            <select className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 min-w-[140px]">
              <option value="">All Locations</option>
              <option value="remote">Remote</option>
              <option value="onsite">On-site</option>
              <option value="hybrid">Hybrid</option>
            </select>
          </div>
        </CardContent>
      </Card>

      {/* Table */}
      <Card className="border border-gray-100 shadow-sm overflow-hidden">
        <CardHeader className="pb-0 pt-4 px-6">
          <CardTitle className="text-base font-semibold">All Job Postings</CardTitle>
        </CardHeader>
        <CardContent className="p-0 mt-3">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-y border-gray-100">
                <tr>
                  <th className="text-left text-xs text-gray-500 font-semibold px-6 py-3 uppercase tracking-wide">Job Title</th>
                  <th className="text-left text-xs text-gray-500 font-semibold px-4 py-3 uppercase tracking-wide">Department</th>
                  <th className="text-left text-xs text-gray-500 font-semibold px-4 py-3 uppercase tracking-wide">Location</th>
                  <th className="text-left text-xs text-gray-500 font-semibold px-4 py-3 uppercase tracking-wide">Applications</th>
                  <th className="text-left text-xs text-gray-500 font-semibold px-4 py-3 uppercase tracking-wide">Status</th>
                  <th className="text-left text-xs text-gray-500 font-semibold px-4 py-3 uppercase tracking-wide">Posted Date</th>
                  <th className="text-left text-xs text-gray-500 font-semibold px-4 py-3 uppercase tracking-wide">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {jobs.map((job) => (
                  <tr key={job.title} className="hover:bg-gray-50/70 transition-colors group">
                    <td className="px-6 py-4">
                      <p className="text-sm font-semibold text-gray-900 group-hover:text-indigo-600 transition-colors">{job.title}</p>
                    </td>
                    <td className="px-4 py-4">
                      <span className="text-sm text-gray-600 bg-gray-100 px-2 py-0.5 rounded-md">{job.dept}</span>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-1 text-sm text-gray-500">
                        <MapPin className="w-3.5 h-3.5" />
                        {job.location}
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-1.5 text-sm font-medium text-gray-800">
                        <Users className="w-3.5 h-3.5 text-gray-400" />
                        {job.applications}
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <Badge variant={statusVariant[job.status]} className="text-xs">
                        {job.status}
                      </Badge>
                    </td>
                    <td className="px-4 py-4 text-sm text-gray-500">{job.posted}</td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-2">
                        <Link href={`/jobs/${job.title.toLowerCase().replace(/\s+/g, "-")}/edit`}>
                          <Button variant="ghost" size="sm" className="gap-1.5 text-xs h-7">
                            <Pencil className="w-3 h-3" />
                            Edit
                          </Button>
                        </Link>
                        <Link href={`/jobs/${job.title.toLowerCase().replace(/\s+/g, "-")}`}>
                          <Button variant="outline" size="sm" className="gap-1.5 text-xs h-7">
                            <Eye className="w-3 h-3" />
                            View
                          </Button>
                        </Link>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between px-6 py-4 border-t border-gray-100">
            <p className="text-sm text-gray-500">Showing <span className="font-medium text-gray-700">1–8</span> of <span className="font-medium text-gray-700">24</span> jobs</p>
            <div className="flex items-center gap-1">
              <Button variant="outline" size="sm" className="h-8 w-8 p-0" disabled>
                <ChevronLeft className="w-4 h-4" />
              </Button>
              {[1, 2, 3].map((page) => (
                <Button
                  key={page}
                  variant={page === 1 ? "default" : "ghost"}
                  size="sm"
                  className="h-8 w-8 p-0 text-xs"
                >
                  {page}
                </Button>
              ))}
              <Button variant="outline" size="sm" className="h-8 w-8 p-0">
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
