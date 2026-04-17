"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/src/components/ui/card"
import { Button } from "@/src/components/ui/button"
import { Input } from "@/src/components/ui/input"
import { Textarea } from "@/src/components/ui/textarea"
import { Badge } from "@/src/components/ui/badge"
import { Building2, Globe, Linkedin, Twitter, MapPin, Users, Calendar, Save, Camera, Plus, X } from "lucide-react"

const values = ["Innovation", "Transparency", "Collaboration", "Diversity & Inclusion", "Work-Life Balance", "Customer Obsession"]

export default function CompanyProfilePage() {
  const [tags, setTags] = useState<string[]>(values)
  const [tagInput, setTagInput] = useState("")

  const addTag = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && tagInput.trim()) {
      setTags([...tags, tagInput.trim()])
      setTagInput("")
    }
  }
  const removeTag = (tag: string) => setTags(tags.filter((t) => t !== tag))

  return (
    <div className="p-6 space-y-6 max-w-4xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Company Profile</h1>
        <p className="text-sm text-gray-500 mt-1">Manage your company&apos;s public presence and branding</p>
      </div>

      {/* Company header preview */}
      <Card className="border border-gray-100 shadow-sm overflow-hidden">
        <div className="h-32 bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600 relative">
          <button className="absolute top-3 right-3 bg-white/20 hover:bg-white/30 text-white rounded-lg px-3 py-1.5 text-xs font-medium flex items-center gap-1.5 transition-colors">
            <Camera className="w-3.5 h-3.5" />
            Change Cover
          </button>
        </div>
        <CardContent className="p-6 pt-0">
          <div className="flex flex-col sm:flex-row sm:items-end gap-4 -mt-10">
            <div className="relative">
              <div className="w-20 h-20 bg-white rounded-2xl border-4 border-white shadow-md flex items-center justify-center">
                <Building2 className="w-10 h-10 text-indigo-600" />
              </div>
              <button className="absolute -bottom-1 -right-1 w-6 h-6 bg-indigo-600 text-white rounded-full flex items-center justify-center hover:bg-indigo-700 transition-colors shadow">
                <Camera className="w-3 h-3" />
              </button>
            </div>
            <div className="flex-1 pb-1">
              <h2 className="text-xl font-bold text-gray-900">TechCo Inc.</h2>
              <div className="flex flex-wrap items-center gap-3 mt-1 text-sm text-gray-500">
                <span className="flex items-center gap-1"><Building2 className="w-3.5 h-3.5" />Software & Technology</span>
                <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5" />201–500 employees</span>
                <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" />San Francisco, CA</span>
                <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" />Founded 2015</span>
              </div>
            </div>
            <Badge variant="success" className="self-start sm:self-auto">Verified</Badge>
          </div>
        </CardContent>
      </Card>

      {/* Edit form */}
      <Card className="border border-gray-100 shadow-sm">
        <CardHeader>
          <CardTitle className="text-base font-semibold">Company Information</CardTitle>
          <CardDescription>This information will be visible to candidates on job listings</CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="sm:col-span-2 space-y-1.5">
              <label className="text-sm font-medium text-gray-700">Company Name</label>
              <Input defaultValue="TechCo Inc." />
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium text-gray-700">Industry</label>
              <select className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500">
                <option selected>Software & Technology</option>
                <option>Financial Services</option>
                <option>Healthcare</option>
                <option>E-Commerce</option>
                <option>Media & Entertainment</option>
                <option>Education</option>
                <option>Manufacturing</option>
                <option>Consulting</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium text-gray-700">Company Size</label>
              <select className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500">
                <option>1–10 employees</option>
                <option>11–50 employees</option>
                <option>51–200 employees</option>
                <option selected>201–500 employees</option>
                <option>501–1,000 employees</option>
                <option>1,001–5,000 employees</option>
                <option>5,000+ employees</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium text-gray-700">Founded Year</label>
              <Input type="number" defaultValue="2015" min="1900" max="2025" />
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium text-gray-700">Headquarters</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input defaultValue="San Francisco, CA" className="pl-10" />
              </div>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-medium text-gray-700">Company Description</label>
            <Textarea
              className="min-h-[130px] resize-y"
              defaultValue="TechCo is a leading SaaS platform helping enterprises modernize their workflows with AI-powered automation. We serve over 2,000 customers across 45 countries, from early-stage startups to Fortune 500 companies.

Our engineering team works on distributed systems, real-time data pipelines, and cutting-edge ML infrastructure. We believe great software is built by empowered teams with the freedom to innovate."
            />
            <p className="text-xs text-gray-400">This appears at the top of your company page — make it compelling!</p>
          </div>
        </CardContent>
      </Card>

      {/* Social & Web */}
      <Card className="border border-gray-100 shadow-sm">
        <CardHeader>
          <CardTitle className="text-base font-semibold">Links & Social Media</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-gray-700">Website</label>
            <div className="relative">
              <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input defaultValue="https://techco.io" className="pl-10" />
            </div>
          </div>
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-gray-700">LinkedIn</label>
            <div className="relative">
              <Linkedin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input defaultValue="https://linkedin.com/company/techco" className="pl-10" />
            </div>
          </div>
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-gray-700">Twitter / X</label>
            <div className="relative">
              <Twitter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input defaultValue="https://twitter.com/techco" className="pl-10" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Culture */}
      <Card className="border border-gray-100 shadow-sm">
        <CardHeader>
          <CardTitle className="text-base font-semibold">Company Culture & Values</CardTitle>
          <CardDescription>Share what makes your company unique — candidates love this!</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span key={tag} className="inline-flex items-center gap-1.5 bg-indigo-50 text-indigo-700 text-sm font-medium px-3 py-1.5 rounded-full border border-indigo-200">
                {tag}
                <button onClick={() => removeTag(tag)} className="text-indigo-400 hover:text-indigo-600 ml-0.5">
                  <X className="w-3.5 h-3.5" />
                </button>
              </span>
            ))}
          </div>
          <div className="flex gap-2">
            <Input
              placeholder="Add a value (e.g. Remote-first) and press Enter..."
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={addTag}
              className="flex-1"
            />
            <Button variant="outline" size="sm" className="gap-1.5 flex-shrink-0" onClick={() => {
              if (tagInput.trim()) { setTags([...tags, tagInput.trim()]); setTagInput("") }
            }}>
              <Plus className="w-4 h-4" />
              Add
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Footer */}
      <div className="flex items-center justify-end gap-3 pt-2 border-t border-gray-100">
        <Button variant="outline">Discard Changes</Button>
        <Button variant="gradient" className="gap-2">
          <Save className="w-4 h-4" />
          Save Changes
        </Button>
      </div>
    </div>
  )
}
