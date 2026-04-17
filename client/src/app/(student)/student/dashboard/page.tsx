import { Button } from "@/src/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/src/components/ui/card";
import { Badge } from "@/src/components/ui/badge";
import {
  Briefcase, Calendar, Eye, Bookmark, FileText, Search,
  Sparkles, Settings, ArrowRight, TrendingUp, Bell
} from "lucide-react";

const stats = [
  { label: "Applications Sent", value: 14, icon: Briefcase, color: "text-blue-600", bg: "bg-blue-50" },
  { label: "Interviews Scheduled", value: 3, icon: Calendar, color: "text-violet-600", bg: "bg-violet-50" },
  { label: "Profile Views", value: 127, icon: Eye, color: "text-emerald-600", bg: "bg-emerald-50" },
  { label: "Jobs Saved", value: 8, icon: Bookmark, color: "text-amber-600", bg: "bg-amber-50" },
];

const applications = [
  { company: "Google", role: "Software Engineer Intern", date: "Jan 15, 2025", status: "Interview" },
  { company: "Meta", role: "Frontend Developer", date: "Jan 12, 2025", status: "Under Review" },
  { company: "Stripe", role: "Full Stack Engineer", date: "Jan 10, 2025", status: "Offer" },
  { company: "Airbnb", role: "React Developer", date: "Jan 8, 2025", status: "Rejected" },
  { company: "Netflix", role: "Backend Engineer", date: "Jan 5, 2025", status: "Under Review" },
];

const statusVariant: Record<string, "default" | "secondary" | "success" | "warning" | "destructive" | "outline"> = {
  "Interview": "warning",
  "Under Review": "secondary",
  "Offer": "success",
  "Rejected": "destructive",
};

const recommendedJobs = [
  {
    company: "Spotify", role: "Junior Software Engineer", salary: "$95k–$120k",
    tags: ["Remote", "Full-time"], logo: "SP", color: "bg-green-500",
  },
  {
    company: "Figma", role: "Frontend Engineer", salary: "$110k–$140k",
    tags: ["Hybrid", "Full-time"], logo: "FG", color: "bg-purple-500",
  },
  {
    company: "Linear", role: "React Developer", salary: "$100k–$130k",
    tags: ["Remote", "Full-time"], logo: "LN", color: "bg-blue-600",
  },
  {
    company: "Vercel", role: "Next.js Engineer", salary: "$120k–$150k",
    tags: ["Remote", "Contract"], logo: "VC", color: "bg-gray-900",
  },
];

const quickActions = [
  { label: "Update Resume", icon: FileText, href: "/resume-ai", color: "text-blue-600 bg-blue-50 hover:bg-blue-100" },
  { label: "Browse Jobs", icon: Search, href: "/jobs", color: "text-violet-600 bg-violet-50 hover:bg-violet-100" },
  { label: "AI Resume Review", icon: Sparkles, href: "/resume-ai", color: "text-amber-600 bg-amber-50 hover:bg-amber-100" },
  { label: "Settings", icon: Settings, href: "/settings", color: "text-gray-600 bg-gray-50 hover:bg-gray-100" },
];

export default function StudentDashboard() {
  const today = new Date().toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" });

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Welcome back, Alex! 👋</h1>
            <p className="text-gray-500 mt-1 flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              {today}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm" className="gap-2">
              <Bell className="w-4 h-4" />
              3 New
            </Button>
            <Button variant="gradient" className="gap-2">
              <TrendingUp className="w-4 h-4" />
              Complete Profile
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((s) => (
            <Card key={s.label} className="border-0 shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 rounded-xl ${s.bg}`}>
                    <s.icon className={`w-5 h-5 ${s.color}`} />
                  </div>
                  <ArrowRight className="w-4 h-4 text-gray-300" />
                </div>
                <p className="text-3xl font-bold text-gray-900">{s.value}</p>
                <p className="text-sm text-gray-500 mt-1">{s.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Recent Applications */}
          <Card className="lg:col-span-2 border-0 shadow-sm">
            <CardHeader className="pb-4">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg font-semibold">Recent Applications</CardTitle>
                <Button variant="ghost" size="sm" className="text-blue-600 hover:text-blue-700 gap-1">
                  View all <ArrowRight className="w-3 h-3" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b bg-gray-50/60">
                      <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wide px-6 py-3">Company</th>
                      <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wide px-6 py-3">Role</th>
                      <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wide px-6 py-3">Applied</th>
                      <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wide px-6 py-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {applications.map((app) => (
                      <tr key={`${app.company}-${app.role}`} className="hover:bg-gray-50/60 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center text-white text-xs font-bold">
                              {app.company[0]}
                            </div>
                            <span className="font-medium text-gray-900 text-sm">{app.company}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">{app.role}</td>
                        <td className="px-6 py-4 text-sm text-gray-500">{app.date}</td>
                        <td className="px-6 py-4">
                          <Badge variant={statusVariant[app.status] ?? "secondary"}>{app.status}</Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          {/* Recommended Jobs */}
          <Card className="border-0 shadow-sm">
            <CardHeader className="pb-4">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg font-semibold">Recommended Jobs</CardTitle>
                <Button variant="ghost" size="sm" className="text-blue-600 hover:text-blue-700 gap-1">
                  See all <ArrowRight className="w-3 h-3" />
                </Button>
              </div>
              <CardDescription>Based on your profile &amp; skills</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 pt-0">
              {recommendedJobs.map((job) => (
                <div key={`${job.company}-${job.role}`} className="p-4 rounded-xl border border-gray-100 hover:border-blue-200 hover:bg-blue-50/30 transition-all group">
                  <div className="flex items-start gap-3">
                    <div className={`w-10 h-10 rounded-xl ${job.color} flex items-center justify-center text-white text-sm font-bold flex-shrink-0`}>
                      {job.logo}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-gray-900 text-sm truncate">{job.role}</p>
                      <p className="text-xs text-gray-500">{job.company}</p>
                      <p className="text-xs font-medium text-emerald-600 mt-1">{job.salary}</p>
                      <div className="flex flex-wrap gap-1 mt-2">
                        {job.tags.map((t) => (
                          <Badge key={t} variant="outline" className="text-xs py-0">{t}</Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                  <Button size="sm" variant="outline" className="w-full mt-3 text-xs group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 transition-all">
                    Apply Now
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg font-semibold">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {quickActions.map((action) => (
                <a
                  key={action.label}
                  href={action.href}
                  className={`flex flex-col items-center gap-3 p-6 rounded-xl transition-all cursor-pointer ${action.color}`}
                >
                  <action.icon className="w-6 h-6" />
                  <span className="text-sm font-medium text-center">{action.label}</span>
                </a>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
