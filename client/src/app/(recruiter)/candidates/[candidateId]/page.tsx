import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card"
import { Button } from "@/src/components/ui/button"
import { Badge } from "@/src/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/src/components/ui/avatar"
import { Textarea } from "@/src/components/ui/textarea"
import {
  ArrowLeft, Mail, Phone, Linkedin, Globe, Star,
  CalendarCheck, CheckCircle2, MessageSquare, FileText,
  Clock, UserCheck, XCircle, Send, MoveRight
} from "lucide-react"

const candidate = {
  id: "c1",
  name: "Alex Johnson",
  role: "Senior Frontend Engineer",
  email: "alex.johnson@email.com",
  phone: "+1 (415) 555-0192",
  linkedin: "linkedin.com/in/alexjohnson",
  website: "alexjohnson.dev",
  stage: "Interview",
  source: "LinkedIn",
  appliedDate: "January 15, 2025",
  rating: 4,
  location: "San Francisco, CA",
  experience: "7 years",
  skills: ["React", "TypeScript", "Next.js", "GraphQL", "Node.js", "CSS/Tailwind", "Jest", "AWS"],
  education: "B.S. Computer Science, UC Berkeley",
  summary: "Experienced frontend engineer with 7+ years building high-performance web applications at scale. Passionate about developer experience and accessibility.",
}

const timeline = [
  { icon: FileText, color: "bg-indigo-100 text-indigo-600", title: "Application Submitted", desc: "Applied for Senior Frontend Engineer", time: "Jan 15, 2025 at 10:32 AM" },
  { icon: CheckCircle2, color: "bg-green-100 text-green-600", title: "Application Reviewed", desc: "Profile reviewed by Sarah Chen", time: "Jan 16, 2025 at 2:15 PM" },
  { icon: MessageSquare, color: "bg-blue-100 text-blue-600", title: "Phone Screen Passed", desc: "30-min call completed — strong communication skills", time: "Jan 18, 2025 at 11:00 AM" },
  { icon: CalendarCheck, color: "bg-purple-100 text-purple-600", title: "Technical Interview Scheduled", desc: "Interview with Engineering team — Jan 22 at 2 PM PST", time: "Jan 19, 2025 at 4:00 PM" },
]

export default async function CandidateDetailPage({ params }: { params: Promise<{ candidateId: string }> }) {
  const { candidateId } = await params

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      {/* Back link */}
      <Link href="/candidates" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700 transition-colors">
        <ArrowLeft className="w-4 h-4" />
        Back to Candidates
      </Link>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Left column (2/3) */}
        <div className="xl:col-span-2 space-y-6">
          {/* Candidate header card */}
          <Card className="border border-gray-100 shadow-sm overflow-hidden">
            <div className="h-24 bg-gradient-to-r from-indigo-500 to-purple-600" />
            <CardContent className="p-6 pt-0">
              <div className="flex flex-col sm:flex-row sm:items-end gap-4 -mt-12">
                <Avatar className="w-20 h-20 border-4 border-white shadow-md flex-shrink-0">
                  <AvatarImage src="" />
                  <AvatarFallback className="bg-indigo-600 text-white text-2xl font-bold">
                    {candidate.name.split(" ").map((n) => n[0]).join("")}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 pb-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h1 className="text-xl font-bold text-gray-900">{candidate.name}</h1>
                    <Badge variant="default" className="bg-indigo-600">{candidate.stage}</Badge>
                  </div>
                  <p className="text-gray-600 text-sm mt-0.5">{candidate.role}</p>
                  <div className="flex gap-0.5 mt-1">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star key={i} className={`w-4 h-4 ${i <= candidate.rating ? "fill-amber-400 text-amber-400" : "text-gray-200"}`} />
                    ))}
                  </div>
                </div>
              </div>

              <p className="text-sm text-gray-600 mt-4 leading-relaxed">{candidate.summary}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Mail className="w-4 h-4 text-gray-400" />
                  <a href={`mailto:${candidate.email}`} className="hover:text-indigo-600">{candidate.email}</a>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Phone className="w-4 h-4 text-gray-400" />
                  {candidate.phone}
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Linkedin className="w-4 h-4 text-gray-400" />
                  <a href={`https://${candidate.linkedin}`} target="_blank" rel="noreferrer" className="hover:text-indigo-600">{candidate.linkedin}</a>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Globe className="w-4 h-4 text-gray-400" />
                  <a href={`https://${candidate.website}`} target="_blank" rel="noreferrer" className="hover:text-indigo-600">{candidate.website}</a>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Timeline */}
          <Card className="border border-gray-100 shadow-sm">
            <CardHeader>
              <CardTitle className="text-base font-semibold">Activity Timeline</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-0">
                {timeline.map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${item.color}`}>
                        <item.icon className="w-4 h-4" />
                      </div>
                      {i < timeline.length - 1 && (
                        <div className="w-px h-full bg-gray-200 my-1 flex-1" style={{ minHeight: "32px" }} />
                      )}
                    </div>
                    <div className="pb-6 flex-1">
                      <p className="text-sm font-semibold text-gray-900">{item.title}</p>
                      <p className="text-sm text-gray-500 mt-0.5">{item.desc}</p>
                      <p className="text-xs text-gray-400 mt-1 flex items-center gap-1">
                        <Clock className="w-3 h-3" />{item.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Notes */}
          <Card className="border border-gray-100 shadow-sm">
            <CardHeader>
              <CardTitle className="text-base font-semibold">Notes</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Existing note */}
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-amber-800">Sarah Chen · Jan 18, 2025</span>
                </div>
                <p className="text-sm text-amber-900">
                  Strong communication skills during phone screen. Very enthusiastic about the role and asked insightful questions about the tech stack. Recommend moving to technical interview.
                </p>
              </div>
              <Textarea placeholder="Add a note about this candidate..." className="min-h-[90px]" />
              <Button variant="outline" size="sm" className="gap-2">
                <Send className="w-3.5 h-3.5" />
                Add Note
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Right column (1/3) */}
        <div className="space-y-6">
          {/* Info card */}
          <Card className="border border-gray-100 shadow-sm">
            <CardHeader>
              <CardTitle className="text-base font-semibold">Candidate Info</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { label: "Source", value: candidate.source },
                { label: "Applied Date", value: candidate.appliedDate },
                { label: "Pipeline Stage", value: candidate.stage },
                { label: "Location", value: candidate.location },
                { label: "Experience", value: candidate.experience },
                { label: "Education", value: candidate.education },
              ].map((row) => (
                <div key={row.label} className="flex justify-between items-start">
                  <span className="text-xs text-gray-500 font-medium w-28 flex-shrink-0">{row.label}</span>
                  <span className="text-xs text-gray-800 font-medium text-right">{row.value}</span>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Skills */}
          <Card className="border border-gray-100 shadow-sm">
            <CardHeader>
              <CardTitle className="text-base font-semibold">Skills</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {candidate.skills.map((skill) => (
                  <span key={skill} className="bg-indigo-50 text-indigo-700 text-xs font-medium px-2.5 py-1 rounded-full border border-indigo-200">
                    {skill}
                  </span>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Actions */}
          <Card className="border border-gray-100 shadow-sm">
            <CardHeader>
              <CardTitle className="text-base font-semibold">Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="default" className="w-full gap-2 justify-start bg-indigo-600 hover:bg-indigo-700">
                <MoveRight className="w-4 h-4" />
                Move to Interview
              </Button>
              <Button variant="outline" className="w-full gap-2 justify-start">
                <CalendarCheck className="w-4 h-4" />
                Schedule Interview
              </Button>
              <Button variant="outline" className="w-full gap-2 justify-start text-green-600 border-green-200 hover:bg-green-50">
                <UserCheck className="w-4 h-4" />
                Send Offer
              </Button>
              <Button variant="outline" className="w-full gap-2 justify-start">
                <Mail className="w-4 h-4" />
                Send Message
              </Button>
              <div className="pt-2 border-t border-gray-100">
                <Button variant="outline" className="w-full gap-2 justify-start text-red-500 border-red-200 hover:bg-red-50">
                  <XCircle className="w-4 h-4" />
                  Reject Candidate
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
