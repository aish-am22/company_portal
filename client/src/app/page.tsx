import Link from "next/link"
import { Briefcase, Users, BarChart2, Sparkles, ArrowRight, CheckCircle2 } from "lucide-react"
import { Button } from "@/src/components/ui/button"
import { Card, CardContent } from "@/src/components/ui/card"
import { Badge } from "@/src/components/ui/badge"

const features = [
  {
    icon: Briefcase,
    title: "Smart Job Matching",
    description: "AI-powered matching connects top candidates with the right roles instantly.",
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
  {
    icon: Users,
    title: "Candidate Pipeline",
    description: "Visualize your entire hiring funnel and move candidates through stages effortlessly.",
    color: "text-indigo-600",
    bg: "bg-indigo-50",
  },
  {
    icon: BarChart2,
    title: "Hiring Analytics",
    description: "Deep insights into time-to-hire, source quality, and team performance.",
    color: "text-purple-600",
    bg: "bg-purple-50",
  },
  {
    icon: Sparkles,
    title: "Resume AI",
    description: "Students get real-time AI feedback to craft standout resumes and cover letters.",
    color: "text-pink-600",
    bg: "bg-pink-50",
  },
]

const stats = [
  { value: "50K+", label: "Active Jobs" },
  { value: "120K+", label: "Students" },
  { value: "8K+", label: "Companies" },
  { value: "94%", label: "Placement Rate" },
]

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Nav */}
      <header className="border-b border-slate-100 sticky top-0 bg-white/80 backdrop-blur z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center">
              <Briefcase className="h-4 w-4 text-white" />
            </div>
            <span className="text-lg font-bold text-slate-900">TalentBridge</span>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login">
              <Button variant="ghost" size="sm">Sign In</Button>
            </Link>
            <Link href="/signup">
              <Button variant="gradient" size="sm">Get Started</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950 py-32">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-700/20 via-transparent to-transparent" />
        <div className="relative max-w-5xl mx-auto px-6 text-center">
          <Badge variant="secondary" className="mb-6 bg-blue-900/50 text-blue-300 border border-blue-700/50">
            🚀 Trusted by 8,000+ companies worldwide
          </Badge>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 leading-tight">
            Hire smarter.
            <span className="block bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
              Get hired faster.
            </span>
          </h1>
          <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto leading-relaxed">
            The modern hiring platform that connects ambitious students with great companies — powered by AI.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/login">
              <Button variant="gradient" size="lg" className="w-full sm:w-auto">
                Login as Student
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/login">
              <Button
                size="lg"
                className="w-full sm:w-auto bg-white/10 text-white border border-white/20 hover:bg-white/20"
              >
                Login as Recruiter
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-slate-100 py-16 bg-slate-50">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-3xl font-extrabold text-slate-900">{s.value}</div>
              <div className="text-sm text-slate-500 mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Everything you need to hire & get hired</h2>
          <p className="text-slate-500 text-lg max-w-xl mx-auto">
            From job posting to offer letter, TalentBridge handles the entire recruitment lifecycle.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f) => (
            <Card key={f.title} className="hover:shadow-md transition-shadow">
              <CardContent className="pt-6">
                <div className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${f.bg} mb-4`}>
                  <f.icon className={`h-5 w-5 ${f.color}`} />
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">{f.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{f.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Why section */}
      <section className="bg-slate-900 py-24">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-white mb-6">
                Built for modern campus recruiting
              </h2>
              <p className="text-slate-400 mb-8 leading-relaxed">
                Stop juggling spreadsheets and email chains. TalentBridge gives your team a single
                source of truth for every candidate, every job, every stage.
              </p>
              <ul className="space-y-3">
                {["Collaborative hiring workflows", "Automated interview scheduling", "Real-time candidate tracking", "GDPR-compliant data storage"].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-slate-300">
                    <CheckCircle2 className="h-5 w-5 text-green-400 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "Avg. Time to Hire", value: "12 days", delta: "↓ 40%" },
                { label: "Offer Acceptance", value: "89%", delta: "↑ 12%" },
                { label: "Candidate NPS", value: "4.8/5", delta: "★★★★★" },
                { label: "Active Recruiters", value: "3,200+", delta: "↑ 25%" },
              ].map((m) => (
                <div key={m.label} className="rounded-xl bg-slate-800 p-5 border border-slate-700">
                  <div className="text-2xl font-bold text-white">{m.value}</div>
                  <div className="text-xs text-slate-400 mt-1">{m.label}</div>
                  <div className="text-xs text-green-400 mt-1">{m.delta}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-r from-blue-600 to-indigo-600">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">Ready to transform your hiring?</h2>
          <p className="text-blue-100 mb-8 text-lg">
            Join thousands of companies already using TalentBridge.
          </p>
          <Link href="/signup">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50 shadow-lg">
              Start for free today
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-100 py-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center">
              <Briefcase className="h-3 w-3 text-white" />
            </div>
            <span className="text-sm font-semibold text-slate-900">TalentBridge</span>
          </div>
          <p className="text-sm text-slate-400">© 2025 TalentBridge Inc. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
