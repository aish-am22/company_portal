"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/src/components/ui/card"
import { Button } from "@/src/components/ui/button"
import { Input } from "@/src/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/src/components/ui/avatar"
import { Badge } from "@/src/components/ui/badge"
import {
  User, Bell, CreditCard, Puzzle, Shield,
  Camera, Save, Eye, EyeOff, AlertTriangle, Check
} from "lucide-react"

const tabs = [
  { id: "account", label: "Account", icon: User },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "billing", label: "Billing", icon: CreditCard },
  { id: "integrations", label: "Integrations", icon: Puzzle },
  { id: "security", label: "Security", icon: Shield },
]

const integrations = [
  { name: "LinkedIn", desc: "Import candidates from LinkedIn", connected: true, logo: "🔗" },
  { name: "Slack", desc: "Get hiring notifications in Slack", connected: true, logo: "💬" },
  { name: "Google Calendar", desc: "Sync interviews with your calendar", connected: false, logo: "📅" },
  { name: "Greenhouse", desc: "Sync with your ATS", connected: false, logo: "🌿" },
  { name: "DocuSign", desc: "Send offer letters digitally", connected: false, logo: "✍️" },
  { name: "Zapier", desc: "Automate your hiring workflows", connected: false, logo: "⚡" },
]

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("account")
  const [showCurrentPwd, setShowCurrentPwd] = useState(false)
  const [showNewPwd, setShowNewPwd] = useState(false)

  return (
    <div className="p-6 space-y-6 max-w-5xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
        <p className="text-sm text-gray-500 mt-1">Manage your account preferences and configurations</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-6">
        {/* Sidebar nav */}
        <nav className="flex sm:flex-col gap-1 sm:w-52 flex-shrink-0 overflow-x-auto sm:overflow-visible">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2.5 px-4 py-2.5 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${
                activeTab === tab.id
                  ? "bg-indigo-50 text-indigo-700 border border-indigo-200"
                  : "text-gray-600 hover:bg-gray-100 hover:text-gray-800"
              }`}
            >
              <tab.icon className="w-4 h-4 flex-shrink-0" />
              {tab.label}
            </button>
          ))}
        </nav>

        {/* Tab content */}
        <div className="flex-1 space-y-6">
          {activeTab === "account" && (
            <>
              {/* Profile */}
              <Card className="border border-gray-100 shadow-sm">
                <CardHeader>
                  <CardTitle className="text-base font-semibold">Profile Information</CardTitle>
                  <CardDescription>Update your personal details</CardDescription>
                </CardHeader>
                <CardContent className="space-y-5">
                  {/* Avatar */}
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <Avatar className="w-20 h-20">
                        <AvatarImage src="" />
                        <AvatarFallback className="bg-indigo-600 text-white text-2xl font-bold">SC</AvatarFallback>
                      </Avatar>
                      <button className="absolute -bottom-1 -right-1 w-7 h-7 bg-indigo-600 text-white rounded-full flex items-center justify-center hover:bg-indigo-700 transition-colors shadow-md">
                        <Camera className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">Sarah Chen</p>
                      <p className="text-xs text-gray-500">Lead Recruiter at TechCo</p>
                      <Button variant="outline" size="sm" className="mt-2 text-xs">
                        Change Photo
                      </Button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-sm font-medium text-gray-700">First Name</label>
                      <Input defaultValue="Sarah" />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-sm font-medium text-gray-700">Last Name</label>
                      <Input defaultValue="Chen" />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-sm font-medium text-gray-700">Email Address</label>
                      <Input type="email" defaultValue="sarah.chen@techco.com" />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-sm font-medium text-gray-700">Phone Number</label>
                      <Input type="tel" defaultValue="+1 (415) 555-0167" />
                    </div>
                    <div className="space-y-1.5 sm:col-span-2">
                      <label className="text-sm font-medium text-gray-700">Job Title</label>
                      <Input defaultValue="Lead Recruiter" />
                    </div>
                  </div>

                  <Button variant="gradient" className="gap-2">
                    <Save className="w-4 h-4" />
                    Save Changes
                  </Button>
                </CardContent>
              </Card>

              {/* Password */}
              <Card className="border border-gray-100 shadow-sm">
                <CardHeader>
                  <CardTitle className="text-base font-semibold">Change Password</CardTitle>
                  <CardDescription>Update your password regularly to keep your account secure</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-gray-700">Current Password</label>
                    <div className="relative">
                      <Input type={showCurrentPwd ? "text" : "password"} placeholder="••••••••" className="pr-10" />
                      <button
                        onClick={() => setShowCurrentPwd(!showCurrentPwd)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      >
                        {showCurrentPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-sm font-medium text-gray-700">New Password</label>
                      <div className="relative">
                        <Input type={showNewPwd ? "text" : "password"} placeholder="••••••••" className="pr-10" />
                        <button
                          onClick={() => setShowNewPwd(!showNewPwd)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                        >
                          {showNewPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-sm font-medium text-gray-700">Confirm New Password</label>
                      <Input type="password" placeholder="••••••••" />
                    </div>
                  </div>
                  <Button variant="outline" className="gap-2">
                    <Shield className="w-4 h-4" />
                    Update Password
                  </Button>
                </CardContent>
              </Card>

              {/* Danger zone */}
              <Card className="border border-red-200 shadow-sm">
                <CardHeader>
                  <CardTitle className="text-base font-semibold text-red-600 flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4" />
                    Danger Zone
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-red-50 rounded-lg border border-red-100">
                    <div>
                      <p className="text-sm font-medium text-gray-900">Deactivate Account</p>
                      <p className="text-xs text-gray-500 mt-0.5">Temporarily disable your account. You can reactivate anytime.</p>
                    </div>
                    <Button variant="outline" size="sm" className="text-red-600 border-red-300 hover:bg-red-50 flex-shrink-0 ml-4">
                      Deactivate
                    </Button>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-red-50 rounded-lg border border-red-100">
                    <div>
                      <p className="text-sm font-medium text-gray-900">Delete Account</p>
                      <p className="text-xs text-gray-500 mt-0.5">Permanently delete your account and all data. This cannot be undone.</p>
                    </div>
                    <Button variant="destructive" size="sm" className="flex-shrink-0 ml-4">
                      Delete Account
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </>
          )}

          {activeTab === "notifications" && (
            <Card className="border border-gray-100 shadow-sm">
              <CardHeader>
                <CardTitle className="text-base font-semibold">Notification Preferences</CardTitle>
                <CardDescription>Choose how and when you&apos;d like to be notified</CardDescription>
              </CardHeader>
              <CardContent className="space-y-5">
                {[
                  { title: "New Applications", desc: "When a candidate applies to your job posting", email: true, push: true },
                  { title: "Stage Updates", desc: "When a candidate moves through pipeline stages", email: true, push: false },
                  { title: "Interview Reminders", desc: "30 minutes before scheduled interviews", email: true, push: true },
                  { title: "Offer Accepted/Rejected", desc: "When a candidate responds to an offer", email: true, push: true },
                  { title: "Team Activity", desc: "When team members take actions on candidates", email: false, push: false },
                  { title: "Weekly Summary", desc: "Weekly digest of hiring activity", email: true, push: false },
                ].map((n) => (
                  <div key={n.title} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                    <div>
                      <p className="text-sm font-medium text-gray-800">{n.title}</p>
                      <p className="text-xs text-gray-500">{n.desc}</p>
                    </div>
                    <div className="flex items-center gap-6 text-xs text-gray-500">
                      <label className="flex flex-col items-center gap-1 cursor-pointer">
                        <input type="checkbox" defaultChecked={n.email} className="rounded text-indigo-600" />
                        <span>Email</span>
                      </label>
                      <label className="flex flex-col items-center gap-1 cursor-pointer">
                        <input type="checkbox" defaultChecked={n.push} className="rounded text-indigo-600" />
                        <span>Push</span>
                      </label>
                    </div>
                  </div>
                ))}
                <Button variant="gradient" className="gap-2">
                  <Save className="w-4 h-4" />
                  Save Preferences
                </Button>
              </CardContent>
            </Card>
          )}

          {activeTab === "billing" && (
            <Card className="border border-gray-100 shadow-sm">
              <CardHeader>
                <CardTitle className="text-base font-semibold">Billing & Subscription</CardTitle>
              </CardHeader>
              <CardContent className="space-y-5">
                <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl p-5 text-white">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs uppercase tracking-wide opacity-80">Current Plan</p>
                      <p className="text-2xl font-bold mt-1">Professional</p>
                      <p className="text-sm opacity-90 mt-1">$99 / month · Billed annually</p>
                    </div>
                    <Badge className="bg-white/20 text-white border-white/30">Active</Badge>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-3 text-center">
                  {[
                    { label: "Active Jobs", value: "24 / 50" },
                    { label: "Team Members", value: "8 / 20" },
                    { label: "Candidates/mo", value: "847 / 2,000" },
                  ].map((s) => (
                    <div key={s.label} className="bg-gray-50 rounded-lg p-3">
                      <p className="text-base font-bold text-gray-900">{s.value}</p>
                      <p className="text-xs text-gray-500">{s.label}</p>
                    </div>
                  ))}
                </div>
                <Button variant="gradient">Upgrade to Enterprise</Button>
              </CardContent>
            </Card>
          )}

          {activeTab === "integrations" && (
            <Card className="border border-gray-100 shadow-sm">
              <CardHeader>
                <CardTitle className="text-base font-semibold">Integrations</CardTitle>
                <CardDescription>Connect your favorite tools to streamline hiring</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {integrations.map((intg) => (
                  <div key={intg.name} className="flex items-center justify-between p-4 border border-gray-100 rounded-xl hover:bg-gray-50 transition-colors">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{intg.logo}</span>
                      <div>
                        <p className="text-sm font-semibold text-gray-900">{intg.name}</p>
                        <p className="text-xs text-gray-500">{intg.desc}</p>
                      </div>
                    </div>
                    {intg.connected ? (
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-green-600 font-medium flex items-center gap-1">
                          <Check className="w-3.5 h-3.5" /> Connected
                        </span>
                        <Button variant="ghost" size="sm" className="text-xs text-red-500 hover:text-red-600 h-7">
                          Disconnect
                        </Button>
                      </div>
                    ) : (
                      <Button variant="outline" size="sm" className="text-xs h-7">
                        Connect
                      </Button>
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>
          )}

          {activeTab === "security" && (
            <Card className="border border-gray-100 shadow-sm">
              <CardHeader>
                <CardTitle className="text-base font-semibold">Security</CardTitle>
              </CardHeader>
              <CardContent className="space-y-5">
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                  <div>
                    <p className="text-sm font-semibold text-gray-900">Two-Factor Authentication</p>
                    <p className="text-xs text-gray-500 mt-0.5">Add an extra layer of security to your account</p>
                  </div>
                  <Badge variant="secondary">Not enabled</Badge>
                </div>
                <Button variant="default" className="bg-indigo-600 hover:bg-indigo-700 gap-2">
                  <Shield className="w-4 h-4" />
                  Enable 2FA
                </Button>

                <div className="border-t border-gray-100 pt-4">
                  <p className="text-sm font-semibold text-gray-800 mb-3">Active Sessions</p>
                  {[
                    { device: "MacBook Pro · Chrome", location: "San Francisco, CA", current: true, time: "Active now" },
                    { device: "iPhone 15 · Safari", location: "San Francisco, CA", current: false, time: "2 hours ago" },
                  ].map((session) => (
                    <div key={session.device} className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0">
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="text-sm font-medium text-gray-800">{session.device}</p>
                          {session.current && <Badge variant="success" className="text-xs">Current</Badge>}
                        </div>
                        <p className="text-xs text-gray-400">{session.location} · {session.time}</p>
                      </div>
                      {!session.current && (
                        <Button variant="ghost" size="sm" className="text-xs text-red-500 h-7">
                          Revoke
                        </Button>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
