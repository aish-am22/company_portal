import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Card, CardContent } from "@/src/components/ui/card";
import { Badge } from "@/src/components/ui/badge";
import { Search, MapPin, Bookmark, Clock, DollarSign, ChevronLeft, ChevronRight, SlidersHorizontal } from "lucide-react";

const jobs = [
  {
    id: "1", company: "Google", role: "Software Engineer Intern", location: "Mountain View, CA",
    salary: "$85k–$110k", tags: ["Remote", "Full-time", "Entry Level"], posted: "2 days ago",
    logo: "G", color: "bg-blue-500", description: "Join Google's engineering team to build scalable systems serving billions of users.",
  },
  {
    id: "2", company: "Meta", role: "Frontend Developer", location: "Menlo Park, CA",
    salary: "$110k–$140k", tags: ["Hybrid", "Full-time", "Mid Level"], posted: "3 days ago",
    logo: "M", color: "bg-blue-700", description: "Work on React and cutting-edge web technologies that power social experiences.",
  },
  {
    id: "3", company: "Stripe", role: "Full Stack Engineer", location: "San Francisco, CA",
    salary: "$120k–$160k", tags: ["On-site", "Full-time", "Mid Level"], posted: "1 week ago",
    logo: "S", color: "bg-violet-600", description: "Build the financial infrastructure that powers internet commerce globally.",
  },
  {
    id: "4", company: "Figma", role: "Product Engineer", location: "Remote",
    salary: "$100k–$130k", tags: ["Remote", "Full-time", "Entry Level"], posted: "5 days ago",
    logo: "F", color: "bg-pink-500", description: "Shape the future of design tools used by millions of designers worldwide.",
  },
  {
    id: "5", company: "Vercel", role: "Next.js Engineer", location: "Remote",
    salary: "$130k–$160k", tags: ["Remote", "Full-time", "Senior"], posted: "1 day ago",
    logo: "V", color: "bg-gray-900", description: "Help build the platform that powers the modern web with Next.js.",
  },
  {
    id: "6", company: "Linear", role: "React Developer", location: "Remote",
    salary: "$110k–$145k", tags: ["Remote", "Full-time", "Mid Level"], posted: "4 days ago",
    logo: "L", color: "bg-indigo-600", description: "Build beautiful, fast product management tools loved by engineering teams.",
  },
  {
    id: "7", company: "Notion", role: "Backend Engineer", location: "New York, NY",
    salary: "$115k–$145k", tags: ["Hybrid", "Full-time", "Mid Level"], posted: "6 days ago",
    logo: "N", color: "bg-gray-700", description: "Scale backend systems that power the all-in-one workspace for millions.",
  },
  {
    id: "8", company: "Spotify", role: "iOS Engineer", location: "Stockholm, Sweden",
    salary: "$105k–$135k", tags: ["Hybrid", "Full-time", "Mid Level"], posted: "1 week ago",
    logo: "SP", color: "bg-green-500", description: "Create exceptional music listening experiences on iOS for over 600M users.",
  },
];

const jobTypes = ["Full-time", "Part-time", "Contract", "Internship", "Freelance"];
const expLevels = ["Entry Level", "Mid Level", "Senior", "Lead", "Manager"];
const salaryRanges = ["$0–$60k", "$60k–$100k", "$100k–$150k", "$150k+"];
const workModes = ["Remote", "Hybrid", "On-site"];

export default function BrowseJobsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Search Hero */}
      <div className="bg-gradient-to-br from-blue-600 via-blue-700 to-violet-700 py-14 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl font-bold text-white mb-3">Find Your Dream Job</h1>
          <p className="text-blue-100 mb-8 text-lg">Discover thousands of opportunities from top companies</p>
          <div className="bg-white rounded-2xl p-2 flex flex-col sm:flex-row gap-2 shadow-xl">
            <div className="flex-1 flex items-center gap-2 px-4">
              <Search className="w-5 h-5 text-gray-400 flex-shrink-0" />
              <Input
                placeholder="Job title, skills, or company..."
                className="border-0 shadow-none focus-visible:ring-0 text-base p-0 h-10"
              />
            </div>
            <div className="w-px bg-gray-200 hidden sm:block" />
            <div className="flex-1 flex items-center gap-2 px-4">
              <MapPin className="w-5 h-5 text-gray-400 flex-shrink-0" />
              <Input
                placeholder="City, state, or remote..."
                className="border-0 shadow-none focus-visible:ring-0 text-base p-0 h-10"
              />
            </div>
            <Button variant="gradient" size="lg" className="px-8 rounded-xl gap-2">
              <Search className="w-4 h-4" />
              Search Jobs
            </Button>
          </div>
          <div className="flex flex-wrap justify-center gap-2 mt-4">
            {["Software Engineer", "Product Manager", "Data Scientist", "UX Designer", "DevOps"].map((t) => (
              <span key={t} className="bg-white/20 text-white text-sm px-3 py-1 rounded-full cursor-pointer hover:bg-white/30 transition-colors">
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-6">

          {/* Filter Sidebar */}
          <aside className="hidden lg:block w-64 flex-shrink-0 space-y-6">
            <div className="bg-white rounded-2xl shadow-sm p-5 border border-gray-100">
              <div className="flex items-center gap-2 mb-5">
                <SlidersHorizontal className="w-4 h-4 text-gray-600" />
                <h3 className="font-semibold text-gray-900">Filters</h3>
                <button className="ml-auto text-xs text-blue-600 hover:underline">Reset all</button>
              </div>

              {/* Job Type */}
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-gray-700 mb-3">Job Type</h4>
                <div className="space-y-2">
                  {jobTypes.map((type) => (
                    <label key={type} className="flex items-center gap-3 cursor-pointer group">
                      <input type="checkbox" className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 w-4 h-4" />
                      <span className="text-sm text-gray-600 group-hover:text-gray-900">{type}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Experience Level */}
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-gray-700 mb-3">Experience Level</h4>
                <div className="space-y-2">
                  {expLevels.map((level) => (
                    <label key={level} className="flex items-center gap-3 cursor-pointer group">
                      <input type="checkbox" className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 w-4 h-4" />
                      <span className="text-sm text-gray-600 group-hover:text-gray-900">{level}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Salary Range */}
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-gray-700 mb-3">Salary Range</h4>
                <div className="space-y-2">
                  {salaryRanges.map((range) => (
                    <label key={range} className="flex items-center gap-3 cursor-pointer group">
                      <input type="radio" name="salary" className="border-gray-300 text-blue-600 focus:ring-blue-500 w-4 h-4" />
                      <span className="text-sm text-gray-600 group-hover:text-gray-900">{range}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Work Mode */}
              <div>
                <h4 className="text-sm font-semibold text-gray-700 mb-3">Work Mode</h4>
                <div className="space-y-2">
                  {workModes.map((mode) => (
                    <label key={mode} className="flex items-center gap-3 cursor-pointer group">
                      <input type="checkbox" className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 w-4 h-4" />
                      <span className="text-sm text-gray-600 group-hover:text-gray-900">{mode}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Jobs List */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-5">
              <p className="text-gray-600 text-sm">
                Showing <span className="font-semibold text-gray-900">{jobs.length}</span> results
              </p>
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-500">Sort by:</span>
                <select className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option>Most Relevant</option>
                  <option>Most Recent</option>
                  <option>Highest Salary</option>
                </select>
              </div>
            </div>

            <div className="space-y-4">
              {jobs.map((job) => (
                <Card key={job.id} className="border border-gray-100 shadow-sm hover:shadow-md hover:border-blue-200 transition-all group">
                  <CardContent className="p-5">
                    <div className="flex items-start gap-4">
                      <div className={`w-12 h-12 rounded-xl ${job.color} flex items-center justify-center text-white font-bold text-sm flex-shrink-0`}>
                        {job.logo}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <a href={`/jobs/${job.id}`} className="text-base font-semibold text-gray-900 hover:text-blue-600 transition-colors line-clamp-1">
                              {job.role}
                            </a>
                            <p className="text-sm text-gray-500 mt-0.5">{job.company}</p>
                          </div>
                          <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors flex-shrink-0">
                            <Bookmark className="w-4 h-4 text-gray-400 hover:text-blue-600" />
                          </button>
                        </div>
                        <p className="text-sm text-gray-500 mt-2 line-clamp-2">{job.description}</p>
                        <div className="flex flex-wrap items-center gap-3 mt-3">
                          <span className="flex items-center gap-1 text-xs text-gray-500">
                            <MapPin className="w-3.5 h-3.5" /> {job.location}
                          </span>
                          <span className="flex items-center gap-1 text-xs text-emerald-600 font-medium">
                            <DollarSign className="w-3.5 h-3.5" /> {job.salary}
                          </span>
                          <span className="flex items-center gap-1 text-xs text-gray-400">
                            <Clock className="w-3.5 h-3.5" /> {job.posted}
                          </span>
                        </div>
                        <div className="flex items-center justify-between mt-4">
                          <div className="flex flex-wrap gap-1.5">
                            {job.tags.map((t) => (
                              <Badge key={t} variant="outline" className="text-xs">{t}</Badge>
                            ))}
                          </div>
                          <div className="flex gap-2">
                            <Button variant="outline" size="sm" className="gap-1 text-xs">
                              <Bookmark className="w-3 h-3" /> Save
                            </Button>
                            <Button size="sm" variant="gradient" className="text-xs">
                              Apply Now
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-center gap-2 mt-8">
              <Button variant="outline" size="sm" className="gap-1">
                <ChevronLeft className="w-4 h-4" /> Previous
              </Button>
              {[1, 2, 3, 4, 5].map((page) => (
                <Button
                  key={page}
                  variant={page === 1 ? "default" : "outline"}
                  size="sm"
                  className="w-9 h-9 p-0"
                >
                  {page}
                </Button>
              ))}
              <Button variant="outline" size="sm" className="gap-1">
                Next <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
