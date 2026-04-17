"use client";

import { useState } from "react";
import { Button } from "@/src/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/src/components/ui/card";
import { Badge } from "@/src/components/ui/badge";
import { Plus, Github, ExternalLink, Star, GitFork, Eye, Trash2, Edit2 } from "lucide-react";

const projects = [
  {
    id: "1",
    title: "DevConnect Platform",
    description: "A full-stack developer networking platform with real-time chat, project collaboration, and code snippet sharing. Features GitHub OAuth integration and WebSocket-powered messaging.",
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Socket.io", "Tailwind CSS"],
    github: "https://github.com/alexj/devconnect",
    demo: "https://devconnect.vercel.app",
    stars: 142,
    forks: 28,
    color: "from-blue-400 to-blue-600",
    bgAccent: "bg-blue-50",
    featured: true,
  },
  {
    id: "2",
    title: "AI Resume Builder",
    description: "An AI-powered resume builder that analyzes job descriptions and tailors your resume for maximum ATS compatibility. Built with OpenAI GPT-4 and React.",
    tech: ["React", "Python", "FastAPI", "OpenAI API", "Redis"],
    github: "https://github.com/alexj/ai-resume",
    demo: "https://ai-resume-builder.app",
    stars: 89,
    forks: 15,
    color: "from-violet-400 to-violet-600",
    bgAccent: "bg-violet-50",
    featured: true,
  },
  {
    id: "3",
    title: "CryptoTracker Dashboard",
    description: "A real-time cryptocurrency tracking dashboard with portfolio management, price alerts, and historical charts. Integrates with CoinGecko API for live data.",
    tech: ["Vue.js", "Node.js", "MongoDB", "WebSockets", "Chart.js"],
    github: "https://github.com/alexj/crypto-tracker",
    demo: "https://crypto-dash.netlify.app",
    stars: 67,
    forks: 11,
    color: "from-emerald-400 to-emerald-600",
    bgAccent: "bg-emerald-50",
    featured: false,
  },
  {
    id: "4",
    title: "Task Flow App",
    description: "A Kanban-style project management app with drag-and-drop functionality, team collaboration, and sprint planning. Inspired by Linear and Jira.",
    tech: ["React", "TypeScript", "Supabase", "DnD Kit", "Zustand"],
    github: "https://github.com/alexj/taskflow",
    demo: "https://taskflow.vercel.app",
    stars: 54,
    forks: 8,
    color: "from-amber-400 to-orange-500",
    bgAccent: "bg-amber-50",
    featured: false,
  },
  {
    id: "5",
    title: "E-Commerce Storefront",
    description: "A high-performance e-commerce storefront with server-side rendering, product search, cart management, and Stripe payments integration.",
    tech: ["Next.js", "Stripe", "Prisma", "PostgreSQL", "Cloudinary"],
    github: "https://github.com/alexj/ecommerce",
    demo: "https://mystore-demo.vercel.app",
    stars: 38,
    forks: 6,
    color: "from-pink-400 to-rose-500",
    bgAccent: "bg-pink-50",
    featured: false,
  },
  {
    id: "6",
    title: "CLI Code Analyzer",
    description: "A command-line tool that analyzes codebases for complexity, dependencies, and potential issues. Generates detailed reports in multiple formats.",
    tech: ["Python", "Click", "AST", "NetworkX", "Rich"],
    github: "https://github.com/alexj/code-analyzer",
    demo: "",
    stars: 29,
    forks: 4,
    color: "from-gray-500 to-gray-700",
    bgAccent: "bg-gray-50",
    featured: false,
  },
];

export default function PortfolioPage() {
  const [filter, setFilter] = useState<"all" | "featured">("all");
  const filtered = filter === "featured" ? projects.filter((p) => p.featured) : projects;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">My Portfolio</h1>
            <p className="text-gray-500 mt-1">Showcase your projects and technical expertise</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex rounded-lg border border-gray-200 bg-white overflow-hidden">
              <button
                onClick={() => setFilter("all")}
                className={`px-4 py-2 text-sm font-medium transition-colors ${filter === "all" ? "bg-blue-600 text-white" : "text-gray-600 hover:bg-gray-50"}`}
              >
                All ({projects.length})
              </button>
              <button
                onClick={() => setFilter("featured")}
                className={`px-4 py-2 text-sm font-medium transition-colors ${filter === "featured" ? "bg-blue-600 text-white" : "text-gray-600 hover:bg-gray-50"}`}
              >
                Featured ({projects.filter((p) => p.featured).length})
              </button>
            </div>
            <Button variant="gradient" className="gap-2">
              <Plus className="w-4 h-4" /> Add Project
            </Button>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: "Total Projects", value: projects.length, icon: Eye },
            { label: "GitHub Stars", value: projects.reduce((a, p) => a + p.stars, 0), icon: Star },
            { label: "Total Forks", value: projects.reduce((a, p) => a + p.forks, 0), icon: GitFork },
            { label: "Live Demos", value: projects.filter((p) => p.demo).length, icon: ExternalLink },
          ].map((stat) => (
            <Card key={stat.label} className="border-0 shadow-sm">
              <CardContent className="p-4 flex items-center gap-3">
                <div className="p-2 rounded-lg bg-blue-50">
                  <stat.icon className="w-4 h-4 text-blue-600" />
                </div>
                <div>
                  <p className="text-xl font-bold text-gray-900">{stat.value}</p>
                  <p className="text-xs text-gray-500">{stat.label}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project) => (
            <Card key={project.id} className="border border-gray-100 shadow-sm hover:shadow-lg transition-all group overflow-hidden">
              {/* Screenshot Placeholder */}
              <div className={`h-44 bg-gradient-to-br ${project.color} relative overflow-hidden`}>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center text-white/80">
                    <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center mx-auto mb-2 backdrop-blur-sm">
                      <Github className="w-8 h-8 text-white" />
                    </div>
                    <p className="text-sm font-medium">{project.title}</p>
                  </div>
                </div>
                {/* Decorative circles */}
                <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full bg-white/10" />
                <div className="absolute -bottom-4 -left-4 w-20 h-20 rounded-full bg-white/10" />
                {project.featured && (
                  <div className="absolute top-3 left-3">
                    <Badge className="bg-white/90 text-gray-800 text-xs gap-1 shadow-sm">
                      <Star className="w-3 h-3 fill-amber-400 text-amber-400" /> Featured
                    </Badge>
                  </div>
                )}
                <div className="absolute top-3 right-3 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="p-1.5 bg-white/90 rounded-lg hover:bg-white transition-colors">
                    <Edit2 className="w-3.5 h-3.5 text-gray-700" />
                  </button>
                  <button className="p-1.5 bg-white/90 rounded-lg hover:bg-white transition-colors">
                    <Trash2 className="w-3.5 h-3.5 text-red-500" />
                  </button>
                </div>
              </div>

              <CardHeader className="pb-2">
                <CardTitle className="text-base">{project.title}</CardTitle>
                <CardDescription className="text-xs leading-relaxed line-clamp-3">
                  {project.description}
                </CardDescription>
              </CardHeader>

              <CardContent className="pt-0 pb-3">
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {project.tech.map((t) => (
                    <Badge key={t} variant="secondary" className="text-xs py-0 px-2">{t}</Badge>
                  ))}
                </div>
                <div className="flex items-center gap-3 text-xs text-gray-400">
                  <span className="flex items-center gap-1">
                    <Star className="w-3.5 h-3.5" /> {project.stars}
                  </span>
                  <span className="flex items-center gap-1">
                    <GitFork className="w-3.5 h-3.5" /> {project.forks}
                  </span>
                </div>
              </CardContent>

              <CardFooter className="pt-0 gap-2">
                <a href={project.github} target="_blank" rel="noreferrer" className="flex-1">
                  <Button variant="outline" size="sm" className="w-full gap-1.5 text-xs">
                    <Github className="w-3.5 h-3.5" /> GitHub
                  </Button>
                </a>
                {project.demo ? (
                  <a href={project.demo} target="_blank" rel="noreferrer" className="flex-1">
                    <Button variant="gradient" size="sm" className="w-full gap-1.5 text-xs">
                      <ExternalLink className="w-3.5 h-3.5" /> Live Demo
                    </Button>
                  </a>
                ) : (
                  <Button variant="secondary" size="sm" className="flex-1 gap-1.5 text-xs" disabled>
                    No Demo
                  </Button>
                )}
              </CardFooter>
            </Card>
          ))}

          {/* Add Project Card */}
          <Card className="border-2 border-dashed border-gray-200 shadow-none hover:border-blue-300 hover:bg-blue-50/30 transition-all cursor-pointer group">
            <CardContent className="flex flex-col items-center justify-center h-full min-h-[300px] gap-3">
              <div className="w-14 h-14 rounded-2xl bg-blue-100 flex items-center justify-center group-hover:bg-blue-200 transition-colors">
                <Plus className="w-7 h-7 text-blue-600" />
              </div>
              <div className="text-center">
                <p className="font-semibold text-gray-700">Add New Project</p>
                <p className="text-sm text-gray-400 mt-1">Showcase your work</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
