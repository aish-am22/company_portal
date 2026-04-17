"use client"

import { useState } from "react"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card"
import { Button } from "@/src/components/ui/button"
import { Input } from "@/src/components/ui/input"
import { Textarea } from "@/src/components/ui/textarea"
import { Badge } from "@/src/components/ui/badge"
import { ArrowLeft, ChevronDown, X, Save, Send, Sparkles } from "lucide-react"

export default function CreateJobPage() {
  const [tags, setTags] = useState<string[]>(["React", "TypeScript", "Next.js"])
  const [tagInput, setTagInput] = useState("")

  const addTag = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && tagInput.trim()) {
      setTags([...tags, tagInput.trim()])
      setTagInput("")
    }
  }

  const removeTag = (tag: string) => setTags(tags.filter((t) => t !== tag))

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href="/jobs">
          <Button variant="ghost" size="sm" className="gap-2 text-gray-500 hover:text-gray-700">
            <ArrowLeft className="w-4 h-4" />
            Back to Jobs
          </Button>
        </Link>
        <div className="h-5 w-px bg-gray-200" />
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Post a New Job</h1>
          <p className="text-sm text-gray-500">Fill out the details to publish a new job listing</p>
        </div>
      </div>

      {/* Progress steps */}
      <div className="flex items-center gap-2">
        {["Job Details", "Requirements", "Review & Publish"].map((step, i) => (
          <div key={step} className="flex items-center gap-2">
            <div className={`flex items-center gap-2 ${i === 0 ? "text-indigo-600" : "text-gray-400"}`}>
              <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                i === 0 ? "bg-indigo-600 text-white" : "bg-gray-100 text-gray-500"
              }`}>
                {i + 1}
              </div>
              <span className="text-sm font-medium hidden sm:block">{step}</span>
            </div>
            {i < 2 && <div className="w-8 h-px bg-gray-200" />}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Left column */}
        <Card className="border border-gray-100 shadow-sm">
          <CardHeader>
            <CardTitle className="text-base font-semibold">Job Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            {/* Job Title */}
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-gray-700">Job Title <span className="text-red-500">*</span></label>
              <Input placeholder="e.g. Senior Frontend Engineer" />
            </div>

            {/* Department */}
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-gray-700">Department <span className="text-red-500">*</span></label>
              <div className="relative">
                <select className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 appearance-none pr-10">
                  <option value="">Select department</option>
                  <option>Engineering</option>
                  <option>Product</option>
                  <option>Design</option>
                  <option>Data</option>
                  <option>Marketing</option>
                  <option>Sales</option>
                  <option>Operations</option>
                  <option>HR</option>
                  <option>Finance</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>
            </div>

            {/* Job Type */}
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-gray-700">Job Type <span className="text-red-500">*</span></label>
              <div className="grid grid-cols-2 gap-2">
                {["Full-time", "Part-time", "Internship", "Contract"].map((type) => (
                  <label key={type} className="flex items-center gap-2 border border-gray-200 rounded-lg px-3 py-2.5 cursor-pointer hover:border-indigo-300 hover:bg-indigo-50/50 transition-colors has-[:checked]:border-indigo-500 has-[:checked]:bg-indigo-50">
                    <input type="radio" name="jobType" value={type} className="text-indigo-600" defaultChecked={type === "Full-time"} />
                    <span className="text-sm text-gray-700">{type}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Location */}
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-gray-700">Location</label>
              <div className="flex gap-2">
                <Input placeholder="e.g. San Francisco, CA" className="flex-1" />
                <select className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500">
                  <option>On-site</option>
                  <option>Remote</option>
                  <option>Hybrid</option>
                </select>
              </div>
            </div>

            {/* Salary Range */}
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-gray-700">Salary Range (USD)</label>
              <div className="flex items-center gap-2">
                <div className="relative flex-1">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">$</span>
                  <Input type="number" placeholder="80,000" className="pl-7" />
                </div>
                <span className="text-gray-400 text-sm">to</span>
                <div className="relative flex-1">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">$</span>
                  <Input type="number" placeholder="120,000" className="pl-7" />
                </div>
                <select className="border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500">
                  <option>/ year</option>
                  <option>/ month</option>
                  <option>/ hour</option>
                </select>
              </div>
            </div>

            {/* Application Deadline */}
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-gray-700">Application Deadline</label>
              <Input type="date" />
            </div>

            {/* Tags */}
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-gray-700">Tags / Skills</label>
              <Input
                placeholder="Type a tag and press Enter..."
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={addTag}
              />
              {tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-2">
                  {tags.map((tag) => (
                    <span key={tag} className="inline-flex items-center gap-1 bg-indigo-50 text-indigo-700 text-xs font-medium px-2.5 py-1 rounded-full border border-indigo-200">
                      {tag}
                      <button onClick={() => removeTag(tag)} className="text-indigo-400 hover:text-indigo-600">
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Right column */}
        <div className="space-y-6">
          <Card className="border border-gray-100 shadow-sm">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-base font-semibold">Job Description</CardTitle>
                <Button variant="ghost" size="sm" className="gap-1.5 text-indigo-600 text-xs">
                  <Sparkles className="w-3.5 h-3.5" />
                  AI Assist
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-gray-700">About the Role <span className="text-red-500">*</span></label>
                <Textarea
                  placeholder="Describe the role, responsibilities, and what success looks like in this position..."
                  className="min-h-[140px] resize-y"
                  defaultValue="We are looking for a talented Senior Frontend Engineer to join our growing team. In this role, you'll work closely with our product and design teams to build exceptional user experiences that delight our customers."
                />
                <p className="text-xs text-gray-400">Tip: Include day-to-day responsibilities, team structure, and impact</p>
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-medium text-gray-700">Requirements <span className="text-red-500">*</span></label>
                <Textarea
                  placeholder="• 5+ years of experience with React&#10;• Strong TypeScript skills&#10;• Experience with modern build tools..."
                  className="min-h-[120px] resize-y"
                  defaultValue={"• 5+ years of experience building production React applications\n• Strong proficiency in TypeScript\n• Experience with state management (Redux, Zustand, or similar)\n• Familiarity with testing frameworks (Jest, Cypress)\n• Bachelor's degree in Computer Science or equivalent experience"}
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-medium text-gray-700">Nice to Have</label>
                <Textarea
                  placeholder="• Experience with Next.js&#10;• Knowledge of GraphQL&#10;• Open source contributions..."
                  className="min-h-[100px] resize-y"
                  defaultValue={"• Experience with Next.js or similar SSR frameworks\n• Familiarity with design systems\n• Open source contributions\n• Experience at a high-growth startup"}
                />
              </div>
            </CardContent>
          </Card>

          {/* Benefits */}
          <Card className="border border-gray-100 shadow-sm">
            <CardHeader>
              <CardTitle className="text-base font-semibold">Benefits & Perks</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-2">
                {[
                  "Health Insurance", "Dental & Vision", "401(k) Match", "Flexible PTO",
                  "Remote Work", "Stock Options", "Learning Budget", "Home Office Stipend"
                ].map((benefit) => (
                  <label key={benefit} className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" className="rounded text-indigo-600 border-gray-300" defaultChecked={["Health Insurance", "Flexible PTO", "Remote Work"].includes(benefit)} />
                    <span className="text-sm text-gray-600">{benefit}</span>
                  </label>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Footer actions */}
      <div className="flex items-center justify-between pt-2 border-t border-gray-100">
        <p className="text-xs text-gray-400">Last saved: never</p>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="gap-2">
            <Save className="w-4 h-4" />
            Save as Draft
          </Button>
          <Button variant="gradient" className="gap-2">
            <Send className="w-4 h-4" />
            Publish Job
          </Button>
        </div>
      </div>
    </div>
  )
}
