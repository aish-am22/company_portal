import { Button } from "@/src/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card";
import { Badge } from "@/src/components/ui/badge";
import {
  ArrowLeft, MapPin, DollarSign, Clock, Briefcase, Building2,
  Globe, Users, CheckCircle2, Bookmark, Share2, Calendar, Star
} from "lucide-react";

export default async function Page({ params }: { params: Promise<{ jobId: string }> }) {
  const { jobId } = await params;

  const job = {
    id: jobId,
    title: "Senior Software Engineer",
    company: "Google",
    companyLogo: "G",
    companyColor: "bg-blue-500",
    location: "Mountain View, CA",
    salary: "$150k–$200k",
    type: "Full-time",
    experience: "4–7 years",
    deadline: "Feb 28, 2025",
    posted: "3 days ago",
    applicants: 234,
    companyWebsite: "google.com",
    companySize: "100,000+ employees",
    companyIndustry: "Technology",
    companyFounded: "1998",
    companyRating: 4.8,
  };

  const description = `We are looking for a talented Senior Software Engineer to join our core infrastructure team. You will work on large-scale distributed systems that power Google's products used by billions of people worldwide.

As a Senior Software Engineer, you will design, build, and maintain systems that are reliable, scalable, and performant. You'll collaborate with cross-functional teams including product managers, designers, and other engineers to deliver high-quality software solutions.

This is an exceptional opportunity to work on problems at a scale that few engineers get to experience, using cutting-edge technologies and best practices.`;

  const requirements = [
    "Bachelor's or Master's degree in Computer Science or equivalent practical experience",
    "4+ years of experience with large-scale distributed systems",
    "Proficiency in one or more of: Go, Java, Python, C++",
    "Strong understanding of data structures, algorithms, and system design",
    "Experience with cloud platforms (GCP, AWS, or Azure)",
    "Excellent problem-solving and communication skills",
    "Experience with microservices architecture and API design",
    "Knowledge of CI/CD pipelines and DevOps practices",
  ];

  const benefits = [
    "Competitive salary and equity package",
    "Comprehensive health, dental, and vision insurance",
    "Flexible work arrangements (hybrid/remote options)",
    "Learning & development budget ($5,000/year)",
    "Free gourmet meals and snacks on campus",
    "401(k) with generous company match",
    "Parental leave (18 weeks paid)",
    "Annual wellness stipend ($1,500)",
  ];

  const similarJobs = [
    { company: "Meta", role: "Staff Software Engineer", salary: "$160k–$220k", logo: "M", color: "bg-blue-700" },
    { company: "Apple", role: "Senior iOS Engineer", salary: "$140k–$190k", logo: "A", color: "bg-gray-800" },
    { company: "Netflix", role: "Senior Backend Engineer", salary: "$170k–$230k", logo: "N", color: "bg-red-600" },
    { company: "Stripe", role: "Senior Full Stack Engineer", salary: "$155k–$210k", logo: "S", color: "bg-violet-600" },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sticky Apply Bar */}
      <div className="sticky top-0 z-20 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
          <a href="/jobs" className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back to Jobs
          </a>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm" className="gap-2">
              <Share2 className="w-4 h-4" /> Share
            </Button>
            <Button variant="outline" size="sm" className="gap-2">
              <Bookmark className="w-4 h-4" /> Save Job
            </Button>
            <Button variant="gradient" className="gap-2">
              Apply Now
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">

            {/* Job Header */}
            <Card className="border-0 shadow-sm">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className={`w-16 h-16 rounded-2xl ${job.companyColor} flex items-center justify-center text-white font-bold text-xl flex-shrink-0`}>
                    {job.companyLogo}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h1 className="text-2xl font-bold text-gray-900">{job.title}</h1>
                    <p className="text-lg text-gray-600 mt-1">{job.company}</p>
                    <div className="flex flex-wrap items-center gap-4 mt-3">
                      <span className="flex items-center gap-1.5 text-sm text-gray-500">
                        <MapPin className="w-4 h-4 text-gray-400" /> {job.location}
                      </span>
                      <span className="flex items-center gap-1.5 text-sm text-emerald-600 font-medium">
                        <DollarSign className="w-4 h-4" /> {job.salary}
                      </span>
                      <span className="flex items-center gap-1.5 text-sm text-gray-500">
                        <Clock className="w-4 h-4 text-gray-400" /> Posted {job.posted}
                      </span>
                      <span className="flex items-center gap-1.5 text-sm text-gray-500">
                        <Users className="w-4 h-4 text-gray-400" /> {job.applicants} applicants
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2 mt-4">
                      <Badge variant="secondary">{job.type}</Badge>
                      <Badge variant="outline">Remote-friendly</Badge>
                      <Badge variant="outline">{job.experience}</Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Job Description */}
            <Card className="border-0 shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg">Job Description</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-gray-600 leading-relaxed whitespace-pre-line text-sm">{description}</div>
              </CardContent>
            </Card>

            {/* Requirements */}
            <Card className="border-0 shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg">Requirements</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {requirements.map((req, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-gray-600">{req}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Benefits */}
            <Card className="border-0 shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg">Benefits &amp; Perks</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {benefits.map((benefit, i) => (
                    <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-emerald-50">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-emerald-800">{benefit}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-5">

            {/* Company Card */}
            <Card className="border-0 shadow-sm">
              <CardHeader>
                <CardTitle className="text-base">About {job.company}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 rounded-xl ${job.companyColor} flex items-center justify-center text-white font-bold`}>
                    {job.companyLogo}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{job.company}</p>
                    <div className="flex items-center gap-1 mt-0.5">
                      <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                      <span className="text-xs text-gray-500">{job.companyRating} rating</span>
                    </div>
                  </div>
                </div>
                <div className="space-y-2.5 text-sm">
                  <div className="flex items-center gap-2 text-gray-600">
                    <Building2 className="w-4 h-4 text-gray-400" />
                    <span>{job.companyIndustry}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Users className="w-4 h-4 text-gray-400" />
                    <span>{job.companySize}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Calendar className="w-4 h-4 text-gray-400" />
                    <span>Founded {job.companyFounded}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Globe className="w-4 h-4 text-gray-400" />
                    <a href={`https://${job.companyWebsite}`} className="text-blue-600 hover:underline">{job.companyWebsite}</a>
                  </div>
                </div>
                <Button variant="outline" size="sm" className="w-full">View Company Profile</Button>
              </CardContent>
            </Card>

            {/* Job Details Sidebar */}
            <Card className="border-0 shadow-sm">
              <CardHeader>
                <CardTitle className="text-base">Job Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between py-2.5 border-b border-gray-50">
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <Briefcase className="w-4 h-4" /> Job Type
                  </div>
                  <Badge variant="secondary">{job.type}</Badge>
                </div>
                <div className="flex items-center justify-between py-2.5 border-b border-gray-50">
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <Star className="w-4 h-4" /> Experience
                  </div>
                  <span className="text-sm font-medium text-gray-900">{job.experience}</span>
                </div>
                <div className="flex items-center justify-between py-2.5 border-b border-gray-50">
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <DollarSign className="w-4 h-4" /> Salary
                  </div>
                  <span className="text-sm font-medium text-emerald-600">{job.salary}</span>
                </div>
                <div className="flex items-center justify-between py-2.5">
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <Calendar className="w-4 h-4" /> Apply By
                  </div>
                  <span className="text-sm font-medium text-gray-900">{job.deadline}</span>
                </div>
              </CardContent>
            </Card>

            {/* CTA Buttons */}
            <div className="space-y-3">
              <Button variant="gradient" size="lg" className="w-full gap-2">
                Apply Now
              </Button>
              <Button variant="outline" size="lg" className="w-full gap-2">
                <Bookmark className="w-4 h-4" /> Save Job
              </Button>
            </div>
          </div>
        </div>

        {/* Similar Jobs */}
        <div className="mt-10">
          <h2 className="text-xl font-bold text-gray-900 mb-5">Similar Jobs</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {similarJobs.map((sj) => (
              <Card key={`${sj.company}-${sj.role}`} className="border border-gray-100 shadow-sm hover:shadow-md hover:border-blue-200 transition-all cursor-pointer">
                <CardContent className="p-5">
                  <div className="flex items-center gap-3 mb-3">
                    <div className={`w-10 h-10 rounded-xl ${sj.color} flex items-center justify-center text-white font-bold text-sm`}>
                      {sj.logo}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 text-sm">{sj.role}</p>
                      <p className="text-xs text-gray-500">{sj.company}</p>
                    </div>
                  </div>
                  <p className="text-sm font-medium text-emerald-600">{sj.salary}</p>
                  <Button size="sm" variant="outline" className="w-full mt-3 text-xs">View Job</Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
