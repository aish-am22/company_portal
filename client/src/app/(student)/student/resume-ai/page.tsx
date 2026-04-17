"use client";

import { useState } from "react";
import { Button } from "@/src/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/src/components/ui/card";
import { Textarea } from "@/src/components/ui/textarea";
import { Badge } from "@/src/components/ui/badge";
import {
  Sparkles, Upload, FileText, CheckCircle2, AlertCircle,
  TrendingUp, Lightbulb, Target, RefreshCw, Download, ChevronRight
} from "lucide-react";

type SectionKey = "summary" | "experience" | "skills" | "education" | "keywords";

const scoreSections: { key: SectionKey; label: string; score: number; color: string; tip: string }[] = [
  { key: "summary", label: "Professional Summary", score: 85, color: "bg-emerald-500", tip: "Strong opening statement. Consider adding quantifiable achievements." },
  { key: "experience", label: "Work Experience", score: 72, color: "bg-amber-500", tip: "Add more metrics to your bullet points (e.g., 'increased performance by 40%')." },
  { key: "skills", label: "Skills Section", score: 90, color: "bg-emerald-500", tip: "Excellent skills section. Well-organized with relevant technical skills." },
  { key: "education", label: "Education", score: 88, color: "bg-emerald-500", tip: "Good education section. Consider adding relevant coursework or honors." },
  { key: "keywords", label: "ATS Keywords", score: 65, color: "bg-red-500", tip: "Missing key terms: 'agile', 'CI/CD', 'microservices'. Add them to improve ATS pass rate." },
];

const feedbackPoints = [
  { type: "success", text: "Strong action verbs used throughout experience section" },
  { type: "success", text: "Consistent formatting and clean layout detected" },
  { type: "success", text: "Quantifiable results present in 3 out of 5 bullet points" },
  { type: "warning", text: "Resume length is 1.2 pages — consider trimming to exactly 1 page" },
  { type: "warning", text: "LinkedIn URL not included in contact information" },
  { type: "error", text: "Missing keywords: 'CI/CD', 'agile methodology', 'microservices'" },
  { type: "error", text: "Work experience dates are inconsistent in format" },
];

const sampleResumeText = `Alex Johnson
alex.johnson@stanford.edu | (555) 234-5678 | LinkedIn: linkedin.com/in/alexj

EDUCATION
Stanford University — B.S. Computer Science | GPA: 3.8/4.0 | Sep 2021 – Jun 2025
Relevant coursework: Algorithms, Operating Systems, Machine Learning, Distributed Systems

EXPERIENCE
Software Engineering Intern — Stripe | Jun 2024 – Aug 2024
• Built real-time payment analytics dashboard using React/TypeScript, reducing load time by 40%
• Collaborated with senior engineers to refactor payment processing APIs
• Implemented automated testing suite, improving code coverage from 62% to 87%

Frontend Developer Intern — Notion | Jan 2024 – Apr 2024
• Developed 12 new UI components using React and Tailwind CSS
• Optimized application performance, improving Lighthouse score from 74 to 94

SKILLS
Languages: TypeScript, Python, Go, SQL | Frameworks: React, Next.js, Node.js
Tools: Docker, Git, PostgreSQL, Redis | Cloud: AWS, GCP

PROJECTS
DevConnect Platform — Next.js, TypeScript, PostgreSQL, Socket.io
• Developer networking platform with real-time chat and code snippet sharing (142 GitHub stars)`;

function ScoreRing({ score }: { score: number }) {
  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;
  const color = score >= 80 ? "#10b981" : score >= 60 ? "#f59e0b" : "#ef4444";

  return (
    <div className="relative w-28 h-28">
      <svg className="w-28 h-28 -rotate-90" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r={radius} fill="none" stroke="#e5e7eb" strokeWidth="8" />
        <circle
          cx="50" cy="50" r={radius} fill="none"
          stroke={color} strokeWidth="8" strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: "stroke-dashoffset 1s ease" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-3xl font-bold text-gray-900">{score}</span>
        <span className="text-xs text-gray-500">/ 100</span>
      </div>
    </div>
  );
}

export default function ResumeAIPage() {
  const [resumeText, setResumeText] = useState(sampleResumeText);
  const [analyzing, setAnalyzing] = useState(false);
  const [analyzed, setAnalyzed] = useState(true);
  const [activeSection, setActiveSection] = useState<SectionKey | null>(null);

  const handleAnalyze = () => {
    setAnalyzing(true);
    setAnalyzed(false);
    setTimeout(() => {
      setAnalyzing(false);
      setAnalyzed(true);
    }, 2000);
  };

  const overallScore = Math.round(scoreSections.reduce((a, s) => a + s.score, 0) / scoreSections.length);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Banner */}
      <div className="bg-gradient-to-br from-violet-600 via-blue-600 to-blue-700 py-12 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white/20 text-white text-sm px-4 py-1.5 rounded-full mb-4 backdrop-blur-sm">
            <Sparkles className="w-4 h-4" />
            Powered by AI
          </div>
          <h1 className="text-4xl font-bold text-white mb-3">AI-Powered Resume Builder</h1>
          <p className="text-blue-100 text-lg max-w-2xl mx-auto">
            Get instant feedback on your resume. Our AI analyzes your content and provides actionable suggestions to help you land more interviews.
          </p>
          <div className="flex items-center justify-center gap-6 mt-6 text-blue-100 text-sm">
            <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4" /> ATS Optimization</span>
            <span className="flex items-center gap-1.5"><Target className="w-4 h-4" /> Keyword Analysis</span>
            <span className="flex items-center gap-1.5"><TrendingUp className="w-4 h-4" /> Score Tracking</span>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          {/* Left: Upload & Input */}
          <div className="space-y-5">
            {/* Upload Zone */}
            <Card className="border-0 shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Upload className="w-5 h-5 text-blue-500" /> Upload Resume
                </CardTitle>
                <CardDescription>Upload your PDF or Word document for analysis</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="border-2 border-dashed border-blue-200 rounded-2xl p-10 text-center bg-blue-50/40 hover:bg-blue-50 hover:border-blue-300 transition-all cursor-pointer group">
                  <div className="w-14 h-14 rounded-2xl bg-blue-100 flex items-center justify-center mx-auto mb-3 group-hover:bg-blue-200 transition-colors">
                    <Upload className="w-7 h-7 text-blue-600" />
                  </div>
                  <p className="font-semibold text-gray-700 mb-1">Drag &amp; drop your resume here</p>
                  <p className="text-sm text-gray-400 mb-4">Supports PDF, DOCX, TXT — Max 5MB</p>
                  <Button variant="outline" size="sm" className="gap-2">
                    <FileText className="w-4 h-4" /> Browse Files
                  </Button>
                </div>
                <div className="flex items-center gap-3 mt-4">
                  <div className="flex-1 h-px bg-gray-200" />
                  <span className="text-xs text-gray-400">or paste your resume text</span>
                  <div className="flex-1 h-px bg-gray-200" />
                </div>
              </CardContent>
            </Card>

            {/* Text Input */}
            <Card className="border-0 shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  <FileText className="w-5 h-5 text-violet-500" /> Resume Text
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Textarea
                  value={resumeText}
                  onChange={(e) => setResumeText(e.target.value)}
                  rows={16}
                  className="font-mono text-xs resize-none leading-relaxed"
                  placeholder="Paste your resume content here..."
                />
                <div className="flex items-center justify-between mt-3">
                  <span className="text-xs text-gray-400">{resumeText.length} characters</span>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" className="gap-1.5 text-xs">
                      <Download className="w-3.5 h-3.5" /> Export
                    </Button>
                    <Button
                      variant="gradient"
                      size="sm"
                      className="gap-1.5 text-xs"
                      onClick={handleAnalyze}
                      disabled={analyzing}
                    >
                      {analyzing ? (
                        <><RefreshCw className="w-3.5 h-3.5 animate-spin" /> Analyzing...</>
                      ) : (
                        <><Sparkles className="w-3.5 h-3.5" /> Analyze Resume</>
                      )}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right: AI Feedback */}
          <div className="space-y-5">
            {/* Overall Score */}
            <Card className="border-0 shadow-sm bg-gradient-to-br from-gray-900 to-gray-800 text-white">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-400 text-sm mb-1">Overall Resume Score</p>
                    <h2 className="text-4xl font-bold mb-2">{overallScore}/100</h2>
                    <Badge
                      className={`${overallScore >= 80 ? "bg-emerald-500" : overallScore >= 60 ? "bg-amber-500" : "bg-red-500"} text-white border-0`}
                    >
                      {overallScore >= 80 ? "Excellent" : overallScore >= 60 ? "Good" : "Needs Work"}
                    </Badge>
                    <p className="text-gray-400 text-xs mt-3">Your resume is better than 72% of candidates</p>
                  </div>
                  <ScoreRing score={overallScore} />
                </div>
              </CardContent>
            </Card>

            {/* Section Scores */}
            <Card className="border-0 shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-blue-500" /> Section Analysis
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {analyzed && scoreSections.map((section) => (
                  <div
                    key={section.key}
                    className={`p-3 rounded-xl cursor-pointer transition-all ${activeSection === section.key ? "bg-blue-50 ring-1 ring-blue-200" : "hover:bg-gray-50"}`}
                    onClick={() => setActiveSection(activeSection === section.key ? null : section.key)}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-gray-700">{section.label}</span>
                        {activeSection === section.key && <ChevronRight className="w-3.5 h-3.5 text-blue-500 rotate-90" />}
                      </div>
                      <span className={`text-sm font-bold ${section.score >= 80 ? "text-emerald-600" : section.score >= 60 ? "text-amber-600" : "text-red-600"}`}>
                        {section.score}
                      </span>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${section.color} rounded-full transition-all duration-700`}
                        style={{ width: `${section.score}%` }}
                      />
                    </div>
                    {activeSection === section.key && (
                      <div className="mt-3 flex items-start gap-2 text-xs text-gray-600 bg-white rounded-lg p-2.5 border border-blue-100">
                        <Lightbulb className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                        {section.tip}
                      </div>
                    )}
                  </div>
                ))}
                {!analyzed && (
                  <div className="text-center py-8 text-gray-400">
                    <Sparkles className="w-10 h-10 mx-auto mb-2 opacity-30" />
                    <p className="text-sm">Click "Analyze Resume" to get your score</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Feedback Points */}
            {analyzed && (
              <Card className="border-0 shadow-sm">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Lightbulb className="w-5 h-5 text-amber-500" /> Detailed Feedback
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2.5">
                  {feedbackPoints.map((f, i) => (
                    <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-gray-50">
                      {f.type === "success" ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                      ) : f.type === "warning" ? (
                        <AlertCircle className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                      ) : (
                        <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                      )}
                      <span className="text-sm text-gray-600">{f.text}</span>
                    </div>
                  ))}
                  <Button variant="gradient" className="w-full mt-2 gap-2">
                    <Sparkles className="w-4 h-4" /> Get AI Suggestions
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
