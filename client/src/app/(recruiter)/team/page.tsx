import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card"
import { Button } from "@/src/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/src/components/ui/avatar"
import { Badge } from "@/src/components/ui/badge"
import { UserPlus, Mail, MoreVertical, Crown, Shield, User, Clock } from "lucide-react"

const members = [
  { id: "1", name: "Sarah Chen", title: "Lead Recruiter", email: "sarah.chen@techco.com", role: "Admin", status: "Active", avatar: "", joined: "Jan 2023" },
  { id: "2", name: "Mike Torres", title: "Senior Recruiter", email: "mike.torres@techco.com", role: "Recruiter", status: "Active", avatar: "", joined: "Mar 2023" },
  { id: "3", name: "Aisha Patel", title: "Technical Recruiter", email: "aisha.patel@techco.com", role: "Recruiter", status: "Active", avatar: "", joined: "Jun 2023" },
  { id: "4", name: "James Wilson", title: "HR Manager", email: "james.wilson@techco.com", role: "Manager", status: "Active", avatar: "", joined: "Aug 2023" },
  { id: "5", name: "Olivia Brooks", title: "Sourcing Specialist", email: "olivia.brooks@techco.com", role: "Recruiter", status: "Active", avatar: "", joined: "Sep 2023" },
  { id: "6", name: "David Kim", title: "Recruiter", email: "david.kim@techco.com", role: "Recruiter", status: "Active", avatar: "", joined: "Oct 2023" },
  { id: "7", name: "Nina Ramirez", title: "Coordinator", email: "nina.ramirez@techco.com", role: "Viewer", status: "Active", avatar: "", joined: "Nov 2023" },
  { id: "8", name: "Chris Lee", title: "Intern Recruiter", email: "chris.lee@techco.com", role: "Viewer", status: "Active", avatar: "", joined: "Jan 2024" },
]

const pendingInvitations = [
  { email: "alex.johnson@outlook.com", role: "Recruiter", sentDate: "Jan 17, 2025", invitedBy: "Sarah Chen" },
  { email: "priya.sharma@gmail.com", role: "Manager", sentDate: "Jan 15, 2025", invitedBy: "James Wilson" },
]

const roleIcon: Record<string, React.ElementType> = {
  Admin: Crown,
  Manager: Shield,
  Recruiter: User,
  Viewer: User,
}

const roleColor: Record<string, string> = {
  Admin: "text-amber-600 bg-amber-50",
  Manager: "text-blue-600 bg-blue-50",
  Recruiter: "text-indigo-600 bg-indigo-50",
  Viewer: "text-gray-500 bg-gray-50",
}

const avatarColors = [
  "bg-indigo-600", "bg-purple-600", "bg-blue-600", "bg-green-600",
  "bg-rose-600", "bg-amber-600", "bg-teal-600", "bg-pink-600",
]

export default function TeamPage() {
  return (
    <div className="p-6 space-y-6 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Team</h1>
          <p className="text-sm text-gray-500 mt-1">Manage your recruiting team and permissions</p>
        </div>
        <Button variant="gradient" className="gap-2">
          <UserPlus className="w-4 h-4" />
          Invite Member
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Total Members", value: "8", color: "bg-indigo-50 text-indigo-600" },
          { label: "Active", value: "8", color: "bg-green-50 text-green-600" },
          { label: "Pending Invites", value: "2", color: "bg-amber-50 text-amber-600" },
        ].map((s) => (
          <div key={s.label} className={`rounded-xl p-4 ${s.color} flex items-center gap-3`}>
            <span className="text-2xl font-bold">{s.value}</span>
            <span className="text-sm font-medium">{s.label}</span>
          </div>
        ))}
      </div>

      {/* Team grid */}
      <div>
        <h2 className="text-base font-semibold text-gray-900 mb-4">Active Members</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {members.map((member, i) => {
            const RoleIcon = roleIcon[member.role]
            return (
              <Card key={member.id} className="border border-gray-100 shadow-sm hover:shadow-md transition-shadow group">
                <CardContent className="p-5">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <Avatar className="w-11 h-11">
                        <AvatarImage src={member.avatar} />
                        <AvatarFallback className={`${avatarColors[i % avatarColors.length]} text-white text-sm font-bold`}>
                          {member.name.split(" ").map((n) => n[0]).join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-sm font-semibold text-gray-900 flex items-center gap-1">
                          {member.name}
                          {member.role === "Admin" && <Crown className="w-3.5 h-3.5 text-amber-500" />}
                        </p>
                        <p className="text-xs text-gray-500">{member.title}</p>
                      </div>
                    </div>
                    <button className="text-gray-400 hover:text-gray-600 opacity-0 group-hover:opacity-100 transition-opacity">
                      <MoreVertical className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <Mail className="w-3.5 h-3.5 text-gray-400" />
                      <span className="truncate">{member.email}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-md ${roleColor[member.role]}`}>
                        <RoleIcon className="w-3 h-3" />
                        {member.role}
                      </div>
                      <Badge variant="success" className="text-xs">{member.status}</Badge>
                    </div>
                    <p className="text-xs text-gray-400">Joined {member.joined}</p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-gray-100 flex gap-2">
                    <Button variant="ghost" size="sm" className="text-xs flex-1 h-7 text-indigo-600 hover:text-indigo-700">
                      Edit Role
                    </Button>
                    {member.role !== "Admin" && (
                      <Button variant="ghost" size="sm" className="text-xs flex-1 h-7 text-red-500 hover:text-red-600">
                        Remove
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            )
          })}

          {/* Invite placeholder */}
          <Card className="border-2 border-dashed border-gray-200 shadow-none hover:border-indigo-300 hover:bg-indigo-50/30 transition-colors cursor-pointer group">
            <CardContent className="p-5 flex flex-col items-center justify-center h-full min-h-[200px] gap-3">
              <div className="w-11 h-11 rounded-full bg-gray-100 group-hover:bg-indigo-100 flex items-center justify-center transition-colors">
                <UserPlus className="w-5 h-5 text-gray-400 group-hover:text-indigo-500 transition-colors" />
              </div>
              <div className="text-center">
                <p className="text-sm font-medium text-gray-600 group-hover:text-indigo-600 transition-colors">Invite a team member</p>
                <p className="text-xs text-gray-400 mt-0.5">Add recruiters, managers, and more</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Pending Invitations */}
      <div>
        <h2 className="text-base font-semibold text-gray-900 mb-4">
          Pending Invitations
          <Badge variant="warning" className="ml-2 text-xs">{pendingInvitations.length}</Badge>
        </h2>
        <Card className="border border-gray-100 shadow-sm">
          <CardContent className="p-0">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="text-left text-xs text-gray-500 font-semibold px-6 py-3 uppercase tracking-wide">Email</th>
                  <th className="text-left text-xs text-gray-500 font-semibold px-4 py-3 uppercase tracking-wide">Role</th>
                  <th className="text-left text-xs text-gray-500 font-semibold px-4 py-3 uppercase tracking-wide">Invited By</th>
                  <th className="text-left text-xs text-gray-500 font-semibold px-4 py-3 uppercase tracking-wide">Sent</th>
                  <th className="text-left text-xs text-gray-500 font-semibold px-4 py-3 uppercase tracking-wide">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {pendingInvitations.map((invite) => (
                  <tr key={invite.email} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center">
                          <Mail className="w-4 h-4 text-gray-400" />
                        </div>
                        <span className="text-sm text-gray-700 font-medium">{invite.email}</span>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <span className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-md ${roleColor[invite.role]}`}>
                        {invite.role}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-sm text-gray-500">{invite.invitedBy}</td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-1 text-xs text-gray-400">
                        <Clock className="w-3.5 h-3.5" />
                        {invite.sentDate}
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="sm" className="text-xs text-indigo-600 h-7">
                          Resend
                        </Button>
                        <Button variant="ghost" size="sm" className="text-xs text-red-500 h-7">
                          Revoke
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      </div>

      {/* Role legend */}
      <Card className="border border-gray-100 shadow-sm bg-gray-50/50">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-semibold text-gray-700">Role Permissions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { role: "Admin", desc: "Full access to all settings, billing, and team management", icon: Crown, color: "text-amber-600" },
              { role: "Manager", desc: "Manage jobs, candidates, and view analytics", icon: Shield, color: "text-blue-600" },
              { role: "Recruiter", desc: "Post jobs, manage candidates, and send messages", icon: User, color: "text-indigo-600" },
              { role: "Viewer", desc: "Read-only access to jobs and candidate profiles", icon: User, color: "text-gray-500" },
            ].map((r) => (
              <div key={r.role} className="flex flex-col gap-1.5">
                <div className={`flex items-center gap-1.5 font-semibold text-sm ${r.color}`}>
                  <r.icon className="w-3.5 h-3.5" />
                  {r.role}
                </div>
                <p className="text-xs text-gray-500 leading-relaxed">{r.desc}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
