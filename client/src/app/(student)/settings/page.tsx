"use client";

import { useState } from "react";
import { Button } from "@/src/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/src/components/ui/card";
import { Input } from "@/src/components/ui/input";
import { Badge } from "@/src/components/ui/badge";
import { Avatar, AvatarFallback } from "@/src/components/ui/avatar";
import { User, Lock, Bell, Palette, Camera, CheckCircle2, Globe, Mail, Phone, GraduationCap, Shield, Eye, MessageSquare, Briefcase } from "lucide-react";

type TabKey = "account" | "privacy" | "notifications" | "appearance";

const tabs: { key: TabKey; label: string; icon: React.ElementType }[] = [
  { key: "account", label: "Account", icon: User },
  { key: "privacy", label: "Privacy", icon: Lock },
  { key: "notifications", label: "Notifications", icon: Bell },
  { key: "appearance", label: "Appearance", icon: Palette },
];

function Toggle({ enabled, onChange }: { enabled: boolean; onChange: () => void }) {
  return (
    <button
      onClick={onChange}
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${enabled ? "bg-blue-600" : "bg-gray-200"}`}
    >
      <span
        className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${enabled ? "translate-x-6" : "translate-x-1"}`}
      />
    </button>
  );
}

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<TabKey>("account");
  const [saved, setSaved] = useState(false);

  const [accountForm, setAccountForm] = useState({
    firstName: "Alex",
    lastName: "Johnson",
    email: "alex.johnson@stanford.edu",
    phone: "+1 (555) 234-5678",
    university: "Stanford University",
    major: "Computer Science",
    graduationYear: "2025",
    linkedIn: "linkedin.com/in/alexj",
    github: "github.com/alexj",
  });

  const [privacy, setPrivacy] = useState({
    profilePublic: true,
    showEmail: false,
    showPhone: false,
    showGPA: true,
    allowRecruiters: true,
    allowCompanies: true,
    showInSearch: true,
    shareActivity: false,
  });

  const [notifications, setNotifications] = useState({
    newMessages: true,
    applicationUpdates: true,
    jobAlerts: true,
    interviewReminders: true,
    profileViews: false,
    weeklyDigest: true,
    marketingEmails: false,
    smsNotifications: false,
  });

  const [theme, setTheme] = useState<"light" | "dark" | "system">("light");
  const [density, setDensity] = useState<"comfortable" | "compact">("comfortable");

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
          <p className="text-gray-500 mt-1">Manage your account preferences and privacy</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar Tabs */}
          <aside className="lg:w-56 flex-shrink-0">
            <nav className="bg-white rounded-2xl shadow-sm border border-gray-100 p-2 space-y-1">
              {tabs.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    activeTab === tab.key
                      ? "bg-blue-600 text-white shadow-sm"
                      : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  {tab.label}
                </button>
              ))}
            </nav>
          </aside>

          {/* Content */}
          <div className="flex-1 min-w-0 space-y-5">

            {/* Account Tab */}
            {activeTab === "account" && (
              <>
                <Card className="border-0 shadow-sm">
                  <CardHeader>
                    <CardTitle className="text-lg">Profile Photo</CardTitle>
                    <CardDescription>Update your profile picture</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-5">
                      <div className="relative">
                        <Avatar className="w-20 h-20">
                          <AvatarFallback className="bg-gradient-to-br from-blue-500 to-violet-600 text-white text-xl font-bold">AJ</AvatarFallback>
                        </Avatar>
                        <button className="absolute bottom-0 right-0 w-7 h-7 rounded-full bg-blue-600 flex items-center justify-center text-white hover:bg-blue-700 transition-colors shadow">
                          <Camera className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div>
                        <Button variant="outline" size="sm">Upload New Photo</Button>
                        <p className="text-xs text-gray-400 mt-1.5">JPG, PNG or GIF — Max 2MB</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-0 shadow-sm">
                  <CardHeader>
                    <CardTitle className="text-lg">Personal Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-1.5 block">First Name</label>
                        <Input value={accountForm.firstName} onChange={(e) => setAccountForm({ ...accountForm, firstName: e.target.value })} />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-1.5 block">Last Name</label>
                        <Input value={accountForm.lastName} onChange={(e) => setAccountForm({ ...accountForm, lastName: e.target.value })} />
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-1.5 block flex items-center gap-1.5">
                        <Mail className="w-3.5 h-3.5 text-gray-400" /> Email Address
                      </label>
                      <Input value={accountForm.email} onChange={(e) => setAccountForm({ ...accountForm, email: e.target.value })} type="email" />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-1.5 block flex items-center gap-1.5">
                        <Phone className="w-3.5 h-3.5 text-gray-400" /> Phone Number
                      </label>
                      <Input value={accountForm.phone} onChange={(e) => setAccountForm({ ...accountForm, phone: e.target.value })} />
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-0 shadow-sm">
                  <CardHeader>
                    <CardTitle className="text-lg">Academic Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-1.5 block flex items-center gap-1.5">
                        <GraduationCap className="w-3.5 h-3.5 text-gray-400" /> University
                      </label>
                      <Input value={accountForm.university} onChange={(e) => setAccountForm({ ...accountForm, university: e.target.value })} />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-1.5 block">Major</label>
                        <Input value={accountForm.major} onChange={(e) => setAccountForm({ ...accountForm, major: e.target.value })} />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-1.5 block">Graduation Year</label>
                        <Input value={accountForm.graduationYear} onChange={(e) => setAccountForm({ ...accountForm, graduationYear: e.target.value })} />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-1.5 block flex items-center gap-1.5">
                          <Globe className="w-3.5 h-3.5 text-gray-400" /> LinkedIn
                        </label>
                        <Input value={accountForm.linkedIn} onChange={(e) => setAccountForm({ ...accountForm, linkedIn: e.target.value })} />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-1.5 block">GitHub</label>
                        <Input value={accountForm.github} onChange={(e) => setAccountForm({ ...accountForm, github: e.target.value })} />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </>
            )}

            {/* Privacy Tab */}
            {activeTab === "privacy" && (
              <>
                <Card className="border-0 shadow-sm">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Eye className="w-5 h-5 text-blue-500" /> Profile Visibility
                    </CardTitle>
                    <CardDescription>Control who can see your profile</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-5">
                    {[
                      { key: "profilePublic" as const, label: "Public Profile", desc: "Anyone can view your profile" },
                      { key: "showEmail" as const, label: "Show Email Address", desc: "Display email on your public profile" },
                      { key: "showPhone" as const, label: "Show Phone Number", desc: "Display phone number on your profile" },
                      { key: "showGPA" as const, label: "Show GPA", desc: "Display your academic GPA" },
                      { key: "showInSearch" as const, label: "Appear in Search Results", desc: "Allow your profile to appear in recruiter searches" },
                    ].map((item) => (
                      <div key={item.key} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                        <div>
                          <p className="text-sm font-medium text-gray-900">{item.label}</p>
                          <p className="text-xs text-gray-500 mt-0.5">{item.desc}</p>
                        </div>
                        <Toggle enabled={privacy[item.key]} onChange={() => setPrivacy({ ...privacy, [item.key]: !privacy[item.key] })} />
                      </div>
                    ))}
                  </CardContent>
                </Card>

                <Card className="border-0 shadow-sm">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <MessageSquare className="w-5 h-5 text-violet-500" /> Who Can Contact You
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-5">
                    {[
                      { key: "allowRecruiters" as const, label: "Recruiters", desc: "Allow recruiters to message you directly" },
                      { key: "allowCompanies" as const, label: "Companies", desc: "Allow companies to reach out about opportunities" },
                      { key: "shareActivity" as const, label: "Share Activity", desc: "Share your job search activity with connections" },
                    ].map((item) => (
                      <div key={item.key} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                        <div>
                          <p className="text-sm font-medium text-gray-900">{item.label}</p>
                          <p className="text-xs text-gray-500 mt-0.5">{item.desc}</p>
                        </div>
                        <Toggle enabled={privacy[item.key]} onChange={() => setPrivacy({ ...privacy, [item.key]: !privacy[item.key] })} />
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </>
            )}

            {/* Notifications Tab */}
            {activeTab === "notifications" && (
              <>
                <Card className="border-0 shadow-sm">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Briefcase className="w-5 h-5 text-blue-500" /> Job &amp; Application Alerts
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-5">
                    {[
                      { key: "applicationUpdates" as const, label: "Application Updates", desc: "Get notified when your application status changes" },
                      { key: "jobAlerts" as const, label: "New Job Alerts", desc: "Receive alerts for jobs matching your preferences" },
                      { key: "interviewReminders" as const, label: "Interview Reminders", desc: "Reminders before scheduled interviews" },
                      { key: "profileViews" as const, label: "Profile Views", desc: "Know when recruiters view your profile" },
                    ].map((item) => (
                      <div key={item.key} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                        <div>
                          <p className="text-sm font-medium text-gray-900">{item.label}</p>
                          <p className="text-xs text-gray-500 mt-0.5">{item.desc}</p>
                        </div>
                        <Toggle enabled={notifications[item.key]} onChange={() => setNotifications({ ...notifications, [item.key]: !notifications[item.key] })} />
                      </div>
                    ))}
                  </CardContent>
                </Card>

                <Card className="border-0 shadow-sm">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Mail className="w-5 h-5 text-violet-500" /> Email Preferences
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-5">
                    {[
                      { key: "newMessages" as const, label: "New Messages", desc: "Email notifications for new messages" },
                      { key: "weeklyDigest" as const, label: "Weekly Digest", desc: "Summary of your job search activity each week" },
                      { key: "marketingEmails" as const, label: "Marketing Emails", desc: "Product updates, tips, and company news" },
                      { key: "smsNotifications" as const, label: "SMS Notifications", desc: "Text message alerts for urgent updates" },
                    ].map((item) => (
                      <div key={item.key} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                        <div>
                          <p className="text-sm font-medium text-gray-900">{item.label}</p>
                          <p className="text-xs text-gray-500 mt-0.5">{item.desc}</p>
                        </div>
                        <Toggle enabled={notifications[item.key]} onChange={() => setNotifications({ ...notifications, [item.key]: !notifications[item.key] })} />
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </>
            )}

            {/* Appearance Tab */}
            {activeTab === "appearance" && (
              <Card className="border-0 shadow-sm">
                <CardHeader>
                  <CardTitle className="text-lg">Appearance</CardTitle>
                  <CardDescription>Customize how the portal looks for you</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <p className="text-sm font-semibold text-gray-700 mb-3">Theme</p>
                    <div className="grid grid-cols-3 gap-3">
                      {(["light", "dark", "system"] as const).map((t) => (
                        <button
                          key={t}
                          onClick={() => setTheme(t)}
                          className={`p-4 rounded-xl border-2 flex flex-col items-center gap-2 transition-all ${theme === t ? "border-blue-600 bg-blue-50" : "border-gray-200 hover:border-gray-300"}`}
                        >
                          <div className={`w-10 h-10 rounded-lg ${t === "light" ? "bg-white border border-gray-200" : t === "dark" ? "bg-gray-900" : "bg-gradient-to-br from-white to-gray-900"}`} />
                          <span className="text-sm font-medium text-gray-700 capitalize">{t}</span>
                          {theme === t && <CheckCircle2 className="w-4 h-4 text-blue-600" />}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="border-t border-gray-100 pt-5">
                    <p className="text-sm font-semibold text-gray-700 mb-3">Display Density</p>
                    <div className="grid grid-cols-2 gap-3">
                      {(["comfortable", "compact"] as const).map((d) => (
                        <button
                          key={d}
                          onClick={() => setDensity(d)}
                          className={`p-4 rounded-xl border-2 flex flex-col items-center gap-2 transition-all ${density === d ? "border-blue-600 bg-blue-50" : "border-gray-200 hover:border-gray-300"}`}
                        >
                          <div className="w-full space-y-1.5">
                            {[1, 2, 3].map((i) => (
                              <div key={i} className={`bg-gray-200 rounded ${d === "comfortable" ? "h-2.5" : "h-1.5"}`} />
                            ))}
                          </div>
                          <span className="text-sm font-medium text-gray-700 capitalize">{d}</span>
                          {density === d && <CheckCircle2 className="w-4 h-4 text-blue-600" />}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="border-t border-gray-100 pt-5">
                    <p className="text-sm font-semibold text-gray-700 mb-3">Accent Color</p>
                    <div className="flex gap-3">
                      {["bg-blue-500", "bg-violet-500", "bg-emerald-500", "bg-orange-500", "bg-pink-500", "bg-gray-900"].map((color) => (
                        <button key={color} className={`w-8 h-8 rounded-full ${color} hover:scale-110 transition-transform ring-2 ring-offset-2 ${color === "bg-blue-500" ? "ring-blue-500" : "ring-transparent"}`} />
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Save Button */}
            <div className="flex items-center justify-between bg-white rounded-2xl shadow-sm border border-gray-100 px-5 py-4">
              <div className="flex items-center gap-2">
                {saved && (
                  <>
                    <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                    <span className="text-sm text-emerald-600 font-medium">Changes saved successfully!</span>
                  </>
                )}
                {!saved && <span className="text-sm text-gray-400">Don&apos;t forget to save your changes</span>}
              </div>
              <div className="flex items-center gap-3">
                <Button variant="outline">Discard</Button>
                <Button variant="gradient" onClick={handleSave} className="gap-2">
                  <Shield className="w-4 h-4" />
                  Save Changes
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
