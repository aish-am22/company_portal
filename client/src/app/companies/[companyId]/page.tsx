import { Button } from "@/src/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card";
import { Badge } from "@/src/components/ui/badge";
import { Avatar, AvatarFallback } from "@/src/components/ui/avatar";
import {
  ArrowLeft, MapPin, Globe, Users, Calendar, Star, Building2,
  Briefcase, Heart, Award, DollarSign, TrendingUp, Linkedin,
  Twitter, CheckCircle2, ExternalLink
} from "lucide-react";

export default async function Page({ params }: { params: Promise<{ companyId: string }> }) {
  const { companyId } = await params;

  const company = {
    id: companyId,
    name: "Google LLC",
    tagline: "Organize the world's information and make it universally accessible",
    industry: "Technology / Software",
    size: "100,000+ employees",
    founded: "1998",
    headquarters: "Mountain View, CA",
    website: "google.com",
    logo: "G",
    color: "bg-blue-500",
    rating: 4.8,
    reviews: 12847,
    openJobs: 4,
    description: `Google LLC is an American multinational technology company focusing on online advertising, search engine technology, cloud computing, computer software, quantum computing, and artificial intelligence. It is considered one of the most innovative companies in the world.

Founded by Larry Page and Sergey Brin while they were PhD students at Stanford University, Google has grown to become one of the most valuable companies in the world with operations in over 50 countries and products used by billions of people every day.

Working at Google means being part of a team that is passionate about using technology to make the world a better place. Googlers work on everything from cutting-edge AI research to consumer apps to infrastructure that powers the internet.`,
  };

  const stats = [
    { label: "Employees", value: "180,000+", icon: Users, color: "text-blue-600", bg: "bg-blue-50" },
    { label: "Founded", value: "1998", icon: Calendar, color: "text-violet-600", bg: "bg-violet-50" },
    { label: "Countries", value: "50+", icon: Globe, color: "text-emerald-600", bg: "bg-emerald-50" },
    { label: "Rating", value: "4.8/5", icon: Star, color: "text-amber-600", bg: "bg-amber-50" },
  ];

  const leadership = [
    { name: "Sundar Pichai", role: "CEO, Alphabet & Google", avatar: "SP", color: "bg-blue-600" },
    { name: "Ruth Porat", role: "CFO, Alphabet & Google", avatar: "RP", color: "bg-emerald-600" },
    { name: "Thomas Kurian", role: "CEO, Google Cloud", avatar: "TK", color: "bg-violet-600" },
    { name: "Jeff Dean", role: "Chief Scientist, Google DeepMind", avatar: "JD", color: "bg-orange-500" },
  ];

  const openJobs = [
    { title: "Senior Software Engineer", dept: "Core Infrastructure", location: "Mountain View, CA", salary: "$150k–$200k", type: "Full-time" },
    { title: "Staff Product Manager", dept: "Google Search", location: "New York, NY", salary: "$160k–$220k", type: "Full-time" },
    { title: "Senior UX Designer", dept: "Google Workspace", location: "San Francisco, CA", salary: "$130k–$175k", type: "Full-time" },
    { title: "ML Research Engineer", dept: "Google DeepMind", location: "London, UK", salary: "$155k–$210k", type: "Full-time" },
  ];

  const values = ["Innovation", "Respect", "Inclusion", "Excellence", "Integrity", "Impact", "Collaboration", "User Focus"];

  const benefits = [
    "Comprehensive health, dental, and vision insurance",
    "Free gourmet meals and snacks on campus",
    "On-site gyms, swimming pools, and fitness classes",
    "$401(k) with generous company match",
    "Generous parental leave (18+ weeks)",
    "$5,000 annual learning & development budget",
    "Shuttle service from Bay Area locations",
    "On-site childcare and backup care",
    "Dog-friendly offices",
    "Annual wellness stipend",
    "Employee stock purchase program",
    "Volunteer time off (20 hours/year)",
  ];

  const reviews = [
    { name: "Software Engineer", rating: 5, text: "Amazing place to work. Challenging problems, brilliant colleagues, and incredible perks. The culture of innovation is real.", date: "Jan 2025" },
    { name: "Product Manager", rating: 4, text: "Great company with lots of opportunities to grow. Can be bureaucratic at times, but overall a fantastic experience.", date: "Dec 2024" },
    { name: "UX Designer", rating: 5, text: "Best design culture I've experienced. Rigorous process but the teams are collaborative and the impact is massive.", date: "Nov 2024" },
  ];

  const tabs = ["Overview", "Jobs", "Culture", "Reviews"];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Back Link */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <a href="/companies" className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 transition-colors w-fit">
            <ArrowLeft className="w-4 h-4" />
            Back to Companies
          </a>
        </div>
      </div>

      {/* Hero Banner */}
      <div className="bg-gradient-to-br from-blue-600 via-blue-700 to-violet-700 py-14 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-center gap-6">
            <div className="w-20 h-20 rounded-2xl bg-white flex items-center justify-center text-3xl font-bold text-blue-600 shadow-lg flex-shrink-0">
              G
            </div>
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-3 mb-2">
                <h1 className="text-3xl font-bold text-white">{company.name}</h1>
                <Badge className="bg-white/20 text-white border-0 backdrop-blur-sm">Verified</Badge>
              </div>
              <p className="text-blue-100 text-base mb-4">{company.tagline}</p>
              <div className="flex flex-wrap items-center gap-5 text-blue-100 text-sm">
                <span className="flex items-center gap-1.5"><Building2 className="w-4 h-4" /> {company.industry}</span>
                <span className="flex items-center gap-1.5"><Users className="w-4 h-4" /> {company.size}</span>
                <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4" /> {company.headquarters}</span>
                <span className="flex items-center gap-1.5"><Globe className="w-4 h-4" />{company.website}</span>
                <span className="flex items-center gap-1.5"><Star className="w-4 h-4 fill-amber-400 text-amber-400" />{company.rating} ({company.reviews.toLocaleString()} reviews)</span>
              </div>
            </div>
            <div className="flex flex-col gap-2 flex-shrink-0">
              <Button className="bg-white text-blue-700 hover:bg-blue-50 gap-2 font-semibold">
                <Briefcase className="w-4 h-4" /> {company.openJobs} Open Jobs
              </Button>
              <Button variant="outline" className="border-white/30 text-white hover:bg-white/10 gap-2">
                <Heart className="w-4 h-4" /> Follow Company
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-1">
            {tabs.map((tab, i) => (
              <button
                key={tab}
                className={`px-5 py-4 text-sm font-medium border-b-2 transition-colors ${
                  i === 0
                    ? "border-blue-600 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                {tab}
                {tab === "Jobs" && <span className="ml-1.5 bg-blue-100 text-blue-600 text-xs px-1.5 py-0.5 rounded-full">{company.openJobs}</span>}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">

            {/* About */}
            <Card className="border-0 shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg">About {company.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-sm leading-relaxed whitespace-pre-line">{company.description}</p>
                <div className="flex items-center gap-3 mt-4">
                  <a href="#" className="flex items-center gap-1.5 text-sm text-blue-600 hover:underline">
                    <Globe className="w-4 h-4" /> {company.website}
                    <ExternalLink className="w-3 h-3" />
                  </a>
                  <a href="#" className="flex items-center gap-1.5 text-sm text-blue-600 hover:underline">
                    <Linkedin className="w-4 h-4" /> LinkedIn
                  </a>
                  <a href="#" className="flex items-center gap-1.5 text-sm text-blue-600 hover:underline">
                    <Twitter className="w-4 h-4" /> Twitter
                  </a>
                </div>
              </CardContent>
            </Card>

            {/* Open Positions */}
            <Card className="border-0 shadow-sm">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">Open Positions</CardTitle>
                  <Badge variant="secondary">{openJobs.length} open</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                {openJobs.map((job, i) => (
                  <div key={i} className="flex items-center justify-between p-4 rounded-xl border border-gray-100 hover:border-blue-200 hover:bg-blue-50/30 transition-all group cursor-pointer">
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-gray-900 text-sm group-hover:text-blue-700">{job.title}</p>
                      <p className="text-xs text-gray-500 mt-0.5">{job.dept}</p>
                      <div className="flex flex-wrap items-center gap-3 mt-1.5">
                        <span className="flex items-center gap-1 text-xs text-gray-400">
                          <MapPin className="w-3 h-3" /> {job.location}
                        </span>
                        <span className="flex items-center gap-1 text-xs text-emerald-600 font-medium">
                          <DollarSign className="w-3 h-3" /> {job.salary}
                        </span>
                        <Badge variant="outline" className="text-xs py-0">{job.type}</Badge>
                      </div>
                    </div>
                    <Button size="sm" variant="outline" className="ml-4 flex-shrink-0 text-xs group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 transition-all">
                      Apply
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Culture */}
            <Card className="border-0 shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Heart className="w-5 h-5 text-pink-500" /> Company Culture &amp; Values
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-5">
                <div>
                  <h4 className="text-sm font-semibold text-gray-700 mb-3">Core Values</h4>
                  <div className="flex flex-wrap gap-2">
                    {values.map((v) => (
                      <Badge key={v} variant="secondary" className="px-3 py-1.5 text-sm">{v}</Badge>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-gray-700 mb-3">Benefits &amp; Perks</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {benefits.map((b, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-sm text-gray-600">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                        {b}
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-gray-700 mb-3">Life at Google</h4>
                  <div className="grid grid-cols-3 gap-3">
                    {["bg-blue-200", "bg-emerald-200", "bg-violet-200", "bg-amber-200", "bg-pink-200", "bg-cyan-200"].map((color, i) => (
                      <div key={i} className={`${color} rounded-xl h-24 flex items-center justify-center`}>
                        <span className="text-xs text-gray-500 font-medium">Team Photo {i + 1}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Reviews */}
            <Card className="border-0 shadow-sm">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Star className="w-5 h-5 text-amber-400" /> Employee Reviews
                  </CardTitle>
                  <div className="flex items-center gap-1.5">
                    <div className="flex">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star key={s} className="w-4 h-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <span className="text-sm font-semibold text-gray-700">{company.rating}</span>
                    <span className="text-xs text-gray-400">({company.reviews.toLocaleString()})</span>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {reviews.map((review, i) => (
                  <div key={i} className="p-4 rounded-xl bg-gray-50">
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <p className="text-sm font-semibold text-gray-900">{review.name}</p>
                        <p className="text-xs text-gray-400">{review.date}</p>
                      </div>
                      <div className="flex">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star key={s} className={`w-3.5 h-3.5 ${s <= review.rating ? "fill-amber-400 text-amber-400" : "text-gray-200"}`} />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 leading-relaxed">{review.text}</p>
                  </div>
                ))}
                <Button variant="outline" className="w-full gap-2">
                  <TrendingUp className="w-4 h-4" /> View All {company.reviews.toLocaleString()} Reviews
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-5">
            {/* Key Stats */}
            <Card className="border-0 shadow-sm">
              <CardHeader>
                <CardTitle className="text-base">Company Overview</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-3">
                  {stats.map((s) => (
                    <div key={s.label} className={`p-3 rounded-xl ${s.bg} text-center`}>
                      <s.icon className={`w-5 h-5 ${s.color} mx-auto mb-1`} />
                      <p className="text-base font-bold text-gray-900">{s.value}</p>
                      <p className="text-xs text-gray-500">{s.label}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Leadership */}
            <Card className="border-0 shadow-sm">
              <CardHeader>
                <CardTitle className="text-base">Leadership Team</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {leadership.map((leader, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <Avatar className="w-10 h-10 flex-shrink-0">
                      <AvatarFallback className={`${leader.color} text-white text-xs font-semibold`}>
                        {leader.avatar}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">{leader.name}</p>
                      <p className="text-xs text-gray-500">{leader.role}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Awards */}
            <Card className="border-0 shadow-sm">
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <Award className="w-4 h-4 text-amber-500" /> Awards &amp; Recognition
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2.5">
                {[
                  "Fortune 100 Best Companies to Work For 2024",
                  "Forbes World's Best Employers 2024",
                  "Glassdoor Best Places to Work 2024",
                  "LinkedIn Top Company 2024",
                ].map((award, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-xs text-gray-600">
                    <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400 flex-shrink-0 mt-0.5" />
                    {award}
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* CTA */}
            <div className="space-y-2.5">
              <Button variant="gradient" className="w-full gap-2">
                <Briefcase className="w-4 h-4" /> View All Open Jobs
              </Button>
              <Button variant="outline" className="w-full gap-2">
                <Heart className="w-4 h-4" /> Follow Company
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
