import { Button } from "@/src/components/ui/button";
import { Card, CardContent } from "@/src/components/ui/card";
import { Badge } from "@/src/components/ui/badge";
import { Avatar, AvatarFallback } from "@/src/components/ui/avatar";
import { Briefcase, CheckCircle2, TrendingUp, Star, Calendar, ArrowRight } from "lucide-react";

const stats = [
  { label: "Total", value: 14, icon: Briefcase, color: "text-blue-600", bg: "bg-blue-50" },
  { label: "Active", value: 8, icon: TrendingUp, color: "text-violet-600", bg: "bg-violet-50" },
  { label: "Interviews", value: 3, icon: Calendar, color: "text-amber-600", bg: "bg-amber-50" },
  { label: "Offers", value: 1, icon: Star, color: "text-emerald-600", bg: "bg-emerald-50" },
];

const tabs = ["All", "Applied", "Under Review", "Interview", "Offer", "Rejected"];

type AppStatus = "Applied" | "Under Review" | "Interview" | "Offer" | "Rejected";

const applications: {
  id: string; company: string; role: string; logo: string; color: string;
  appliedDate: string; status: AppStatus; location: string; salary: string;
}[] = [
  { id: "1", company: "Google", role: "Software Engineer Intern", logo: "G", color: "bg-blue-500", appliedDate: "Jan 15, 2025", status: "Interview", location: "Mountain View, CA", salary: "$85k" },
  { id: "2", company: "Meta", role: "Frontend Developer", logo: "M", color: "bg-blue-700", appliedDate: "Jan 12, 2025", status: "Under Review", location: "Menlo Park, CA", salary: "$110k" },
  { id: "3", company: "Stripe", role: "Full Stack Engineer", logo: "S", color: "bg-violet-600", appliedDate: "Jan 10, 2025", status: "Offer", location: "San Francisco, CA", salary: "$130k" },
  { id: "4", company: "Airbnb", role: "React Developer", logo: "A", color: "bg-pink-500", appliedDate: "Jan 8, 2025", status: "Rejected", location: "San Francisco, CA", salary: "$105k" },
  { id: "5", company: "Netflix", role: "Backend Engineer", logo: "N", color: "bg-red-600", appliedDate: "Jan 5, 2025", status: "Under Review", location: "Los Gatos, CA", salary: "$120k" },
  { id: "6", company: "Spotify", role: "iOS Engineer", logo: "SP", color: "bg-green-500", appliedDate: "Jan 3, 2025", status: "Applied", location: "Remote", salary: "$100k" },
  { id: "7", company: "Figma", role: "Product Engineer", logo: "F", color: "bg-pink-400", appliedDate: "Dec 28, 2024", status: "Applied", location: "Remote", salary: "$115k" },
  { id: "8", company: "Linear", role: "React Developer", logo: "L", color: "bg-indigo-600", appliedDate: "Dec 24, 2024", status: "Interview", location: "Remote", salary: "$110k" },
];

const stages = ["Applied", "Review", "Interview", "Offer"] as const;

const stageIndex: Record<AppStatus, number> = {
  Applied: 0,
  "Under Review": 1,
  Interview: 2,
  Offer: 3,
  Rejected: -1,
};

const statusVariant: Record<AppStatus, "default" | "secondary" | "success" | "warning" | "destructive" | "outline"> = {
  Applied: "outline",
  "Under Review": "secondary",
  Interview: "warning",
  Offer: "success",
  Rejected: "destructive",
};

function StageProgress({ status }: { status: AppStatus }) {
  if (status === "Rejected") {
    return (
      <div className="flex items-center gap-2 mt-3">
        <div className="flex-1 h-2 bg-red-100 rounded-full">
          <div className="h-full w-1/4 bg-red-400 rounded-full" />
        </div>
        <span className="text-xs text-red-500 font-medium">Application rejected</span>
      </div>
    );
  }
  const current = stageIndex[status];
  return (
    <div className="mt-3">
      <div className="flex justify-between mb-1.5">
        {stages.map((stage, i) => (
          <span
            key={stage}
            className={`text-xs font-medium ${i <= current ? "text-blue-600" : "text-gray-400"}`}
          >
            {stage}
          </span>
        ))}
      </div>
      <div className="relative h-2 bg-gray-100 rounded-full overflow-hidden">
        <div
          className="absolute left-0 top-0 h-full bg-gradient-to-r from-blue-500 to-violet-500 rounded-full transition-all"
          style={{ width: `${((current + 1) / stages.length) * 100}%` }}
        />
        <div className="absolute inset-0 flex justify-between items-center px-[2px]">
          {stages.map((_, i) => (
            <div
              key={i}
              className={`w-3 h-3 rounded-full border-2 ${
                i <= current
                  ? "bg-white border-blue-500"
                  : "bg-gray-200 border-gray-300"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ApplicationsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">

        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">My Applications</h1>
            <p className="text-gray-500 mt-1">Track all your job applications in one place</p>
          </div>
          <Button variant="gradient" className="gap-2">
            <Briefcase className="w-4 h-4" />
            Browse Jobs
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {stats.map((s) => (
            <Card key={s.label} className="border-0 shadow-sm">
              <CardContent className="p-5 flex items-center gap-4">
                <div className={`p-3 rounded-xl ${s.bg}`}>
                  <s.icon className={`w-5 h-5 ${s.color}`} />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">{s.value}</p>
                  <p className="text-xs text-gray-500">{s.label}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-2">
          {tabs.map((tab, i) => (
            <button
              key={tab}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                i === 0
                  ? "bg-blue-600 text-white shadow-sm"
                  : "bg-white text-gray-600 border border-gray-200 hover:border-blue-300 hover:text-blue-600"
              }`}
            >
              {tab}
              {i === 0 && <span className="ml-1.5 bg-blue-500 text-white text-xs px-1.5 py-0.5 rounded-full">{applications.length}</span>}
            </button>
          ))}
        </div>

        {/* Applications List */}
        <div className="space-y-4">
          {applications.map((app) => (
            <Card key={app.id} className="border border-gray-100 shadow-sm hover:shadow-md transition-all">
              <CardContent className="p-5">
                <div className="flex items-start gap-4">
                  <Avatar className="w-12 h-12 flex-shrink-0">
                    <AvatarFallback className={`${app.color} text-white font-bold text-sm`}>
                      {app.logo}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-semibold text-gray-900">{app.role}</h3>
                        <p className="text-sm text-gray-500 mt-0.5">
                          {app.company} · {app.location} · {app.salary}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <Badge variant={statusVariant[app.status]}>{app.status}</Badge>
                      </div>
                    </div>

                    <StageProgress status={app.status} />

                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center gap-1.5 text-xs text-gray-400">
                        <Calendar className="w-3.5 h-3.5" />
                        Applied {app.appliedDate}
                      </div>
                      <div className="flex items-center gap-2">
                        {app.status === "Interview" && (
                          <Button size="sm" variant="outline" className="text-xs gap-1 text-amber-600 border-amber-200 hover:bg-amber-50">
                            <Calendar className="w-3 h-3" /> Schedule Interview
                          </Button>
                        )}
                        {app.status === "Offer" && (
                          <Button size="sm" variant="outline" className="text-xs gap-1 text-emerald-600 border-emerald-200 hover:bg-emerald-50">
                            <CheckCircle2 className="w-3 h-3" /> Review Offer
                          </Button>
                        )}
                        <Button size="sm" variant="ghost" className="text-xs gap-1 text-gray-500">
                          View Details <ArrowRight className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
