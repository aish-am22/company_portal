"use client";

import { useState } from "react";
import { Button } from "@/src/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card";
import { Badge } from "@/src/components/ui/badge";
import { Avatar, AvatarImage, AvatarFallback } from "@/src/components/ui/avatar";
import { Input } from "@/src/components/ui/input";
import { Textarea } from "@/src/components/ui/textarea";
import {
  Edit2, Github, Linkedin, GraduationCap, Briefcase, Award,
  Code2, MapPin, Mail, Phone, CheckCircle2, Plus, ExternalLink
} from "lucide-react";

const techSkills = ["React", "TypeScript", "Next.js", "Node.js", "Python", "PostgreSQL", "GraphQL", "Docker", "Git", "AWS", "Tailwind CSS", "REST APIs"];
const softSkills = ["Problem Solving", "Team Collaboration", "Communication", "Leadership", "Agile", "Critical Thinking"];

const certifications = [
  { name: "AWS Certified Solutions Architect", issuer: "Amazon Web Services", date: "Nov 2024", id: "AWS-2024-1234" },
  { name: "Google Professional Cloud Developer", issuer: "Google Cloud", date: "Aug 2024", id: "GCP-2024-5678" },
  { name: "Meta React Developer Certificate", issuer: "Meta", date: "May 2024", id: "META-2024-9012" },
];

const experiences = [
  {
    role: "Software Engineering Intern",
    company: "Stripe",
    duration: "Jun 2024 – Aug 2024",
    location: "San Francisco, CA",
    bullets: [
      "Built a real-time payment analytics dashboard using React and TypeScript, reducing load time by 40%",
      "Collaborated with 3 senior engineers to refactor legacy payment processing APIs",
      "Implemented automated testing suite, improving code coverage from 62% to 87%",
    ],
  },
  {
    role: "Frontend Developer Intern",
    company: "Notion",
    duration: "Jan 2024 – Apr 2024",
    location: "Remote",
    bullets: [
      "Developed 12 new UI components using React and Tailwind CSS for the core product",
      "Optimized application performance, improving Lighthouse score from 74 to 94",
    ],
  },
];

const completionItems = [
  { label: "Profile Photo", done: true },
  { label: "About Me", done: true },
  { label: "Education", done: true },
  { label: "Work Experience", done: true },
  { label: "Skills", done: true },
  { label: "Resume Upload", done: false },
  { label: "Portfolio Projects", done: false },
  { label: "Certifications", done: true },
];

export default function ProfilePage() {
  const [editingAbout, setEditingAbout] = useState(false);
  const [bio, setBio] = useState(
    "Passionate software engineer with a love for building beautiful, performant web applications. Currently pursuing a BS in Computer Science at Stanford University. I thrive in fast-paced environments and love solving complex problems with elegant solutions. Looking for full-time opportunities starting June 2025."
  );

  const completedItems = completionItems.filter((i) => i.done).length;
  const completionPct = Math.round((completedItems / completionItems.length) * 100);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">

        {/* Profile Header */}
        <Card className="border-0 shadow-sm overflow-hidden">
          <div className="h-32 bg-gradient-to-r from-blue-600 via-violet-600 to-purple-700" />
          <CardContent className="px-6 pb-6">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 -mt-12">
              <div className="flex items-end gap-4">
                <Avatar className="w-24 h-24 border-4 border-white shadow-lg">
                  <AvatarImage src="" alt="Alex Johnson" />
                  <AvatarFallback className="bg-gradient-to-br from-blue-500 to-violet-600 text-white text-2xl font-bold">AJ</AvatarFallback>
                </Avatar>
                <div className="pb-1">
                  <h1 className="text-2xl font-bold text-gray-900">Alex Johnson</h1>
                  <p className="text-gray-500 flex items-center gap-1 mt-0.5">
                    <GraduationCap className="w-4 h-4" />
                    Computer Science · Stanford University
                  </p>
                  <p className="text-gray-400 text-sm flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3.5 h-3.5" />
                    Palo Alto, CA
                  </p>
                </div>
              </div>
              <Button variant="outline" className="gap-2 sm:mb-1">
                <Edit2 className="w-4 h-4" /> Edit Profile
              </Button>
            </div>

            <div className="flex flex-wrap items-center gap-4 mt-5 pt-5 border-t border-gray-100">
              <div className="flex items-center gap-2 text-sm">
                <GraduationCap className="w-4 h-4 text-gray-400" />
                <span className="text-gray-600">Class of 2025 · GPA 3.8</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Mail className="w-4 h-4 text-gray-400" />
                <span className="text-gray-600">alex.johnson@stanford.edu</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Phone className="w-4 h-4 text-gray-400" />
                <span className="text-gray-600">+1 (555) 234-5678</span>
              </div>
              <div className="flex items-center gap-3 ml-auto">
                <a href="#" className="flex items-center gap-1.5 text-sm text-blue-600 hover:underline">
                  <Linkedin className="w-4 h-4" /> LinkedIn
                </a>
                <a href="#" className="flex items-center gap-1.5 text-sm text-gray-700 hover:underline">
                  <Github className="w-4 h-4" /> GitHub
                </a>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">

            {/* About Me */}
            <Card className="border-0 shadow-sm">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">About Me</CardTitle>
                  <Button variant="ghost" size="sm" className="gap-2" onClick={() => setEditingAbout(!editingAbout)}>
                    <Edit2 className="w-4 h-4" /> {editingAbout ? "Save" : "Edit"}
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                {editingAbout ? (
                  <Textarea
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    rows={5}
                    className="resize-none text-sm"
                  />
                ) : (
                  <p className="text-gray-600 text-sm leading-relaxed">{bio}</p>
                )}
              </CardContent>
            </Card>

            {/* Education */}
            <Card className="border-0 shadow-sm">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">Education</CardTitle>
                  <Button variant="ghost" size="sm" className="gap-2">
                    <Edit2 className="w-4 h-4" /> Edit
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-red-600 flex items-center justify-center text-white font-bold flex-shrink-0">
                    SU
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Stanford University</h3>
                    <p className="text-sm text-gray-600">Bachelor of Science, Computer Science</p>
                    <p className="text-sm text-gray-400 mt-0.5">Sep 2021 – Jun 2025 · Palo Alto, CA</p>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      <Badge variant="outline" className="text-xs">GPA: 3.8/4.0</Badge>
                      <Badge variant="outline" className="text-xs">Dean's List</Badge>
                      <Badge variant="outline" className="text-xs">CS Society</Badge>
                    </div>
                    <p className="text-sm text-gray-500 mt-2">
                      Relevant coursework: Algorithms, Operating Systems, Machine Learning, Databases, Distributed Systems
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Work Experience */}
            <Card className="border-0 shadow-sm">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">Work Experience</CardTitle>
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="sm" className="gap-1">
                      <Plus className="w-4 h-4" /> Add
                    </Button>
                    <Button variant="ghost" size="sm" className="gap-2">
                      <Edit2 className="w-4 h-4" /> Edit
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                {experiences.map((exp, i) => (
                  <div key={i} className={`flex items-start gap-4 ${i > 0 ? "pt-6 border-t border-gray-100" : ""}`}>
                    <div className="w-10 h-10 rounded-xl bg-violet-100 flex items-center justify-center flex-shrink-0">
                      <Briefcase className="w-5 h-5 text-violet-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">{exp.role}</h3>
                      <p className="text-sm text-gray-600">{exp.company} · {exp.location}</p>
                      <p className="text-xs text-gray-400 mt-0.5">{exp.duration}</p>
                      <ul className="mt-2 space-y-1.5">
                        {exp.bullets.map((b, j) => (
                          <li key={j} className="flex items-start gap-2 text-sm text-gray-600">
                            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-500 flex-shrink-0" />
                            {b}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Skills */}
            <Card className="border-0 shadow-sm">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">Skills</CardTitle>
                  <Button variant="ghost" size="sm" className="gap-2">
                    <Edit2 className="w-4 h-4" /> Edit
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-5">
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Code2 className="w-4 h-4 text-blue-500" />
                    <h4 className="text-sm font-semibold text-gray-700">Technical Skills</h4>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {techSkills.map((skill) => (
                      <Badge key={skill} variant="secondary" className="px-3 py-1">{skill}</Badge>
                    ))}
                  </div>
                </div>
                <div className="pt-4 border-t border-gray-100">
                  <div className="flex items-center gap-2 mb-3">
                    <Award className="w-4 h-4 text-violet-500" />
                    <h4 className="text-sm font-semibold text-gray-700">Soft Skills</h4>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {softSkills.map((skill) => (
                      <Badge key={skill} variant="outline" className="px-3 py-1">{skill}</Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Certifications */}
            <Card className="border-0 shadow-sm">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">Certifications</CardTitle>
                  <Button variant="ghost" size="sm" className="gap-1">
                    <Plus className="w-4 h-4" /> Add
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {certifications.map((cert, i) => (
                  <div key={i} className="flex items-start gap-4 p-4 rounded-xl bg-gray-50 hover:bg-blue-50 transition-colors">
                    <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center flex-shrink-0">
                      <Award className="w-5 h-5 text-amber-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-gray-900 text-sm">{cert.name}</h4>
                      <p className="text-xs text-gray-500 mt-0.5">{cert.issuer} · Issued {cert.date}</p>
                      <p className="text-xs text-gray-400 font-mono mt-0.5">ID: {cert.id}</p>
                    </div>
                    <Button variant="ghost" size="sm" className="flex-shrink-0">
                      <ExternalLink className="w-3.5 h-3.5 text-gray-400" />
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-5">
            {/* Profile Completion */}
            <Card className="border-0 shadow-sm">
              <CardHeader>
                <CardTitle className="text-base">Profile Completion</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-3 mb-4">
                  <div className="relative w-16 h-16 flex-shrink-0">
                    <svg viewBox="0 0 36 36" className="w-16 h-16 -rotate-90">
                      <circle cx="18" cy="18" r="15.9" fill="none" stroke="#e5e7eb" strokeWidth="3" />
                      <circle
                        cx="18" cy="18" r="15.9" fill="none"
                        stroke="url(#grad)" strokeWidth="3" strokeLinecap="round"
                        strokeDasharray={`${completionPct} ${100 - completionPct}`}
                      />
                      <defs>
                        <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#3b82f6" />
                          <stop offset="100%" stopColor="#8b5cf6" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <span className="absolute inset-0 flex items-center justify-center text-sm font-bold text-gray-900">
                      {completionPct}%
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Almost there!</p>
                    <p className="text-xs text-gray-500">{completedItems}/{completionItems.length} sections complete</p>
                  </div>
                </div>
                <div className="space-y-2">
                  {completionItems.map((item) => (
                    <div key={item.label} className="flex items-center gap-2">
                      <CheckCircle2 className={`w-4 h-4 flex-shrink-0 ${item.done ? "text-emerald-500" : "text-gray-200"}`} />
                      <span className={`text-xs ${item.done ? "text-gray-600" : "text-gray-400"}`}>{item.label}</span>
                      {!item.done && <Badge variant="warning" className="text-xs ml-auto py-0">Add</Badge>}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Edit */}
            <Card className="border-0 shadow-sm">
              <CardHeader>
                <CardTitle className="text-base">Quick Info</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <label className="text-xs font-medium text-gray-500 mb-1 block">Full Name</label>
                  <Input defaultValue="Alex Johnson" className="h-9 text-sm" />
                </div>
                <div>
                  <label className="text-xs font-medium text-gray-500 mb-1 block">University</label>
                  <Input defaultValue="Stanford University" className="h-9 text-sm" />
                </div>
                <div>
                  <label className="text-xs font-medium text-gray-500 mb-1 block">Graduation Year</label>
                  <Input defaultValue="2025" className="h-9 text-sm" />
                </div>
                <div>
                  <label className="text-xs font-medium text-gray-500 mb-1 block">GPA</label>
                  <Input defaultValue="3.8" className="h-9 text-sm" />
                </div>
                <Button variant="gradient" size="sm" className="w-full mt-2">Save Changes</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
