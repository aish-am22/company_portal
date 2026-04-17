import { Avatar, AvatarFallback, AvatarImage } from "@/src/components/ui/avatar"
import { Button } from "@/src/components/ui/button"
import { Input } from "@/src/components/ui/input"
import { Badge } from "@/src/components/ui/badge"
import { Search, Send, Paperclip, MoreVertical, Phone, Video } from "lucide-react"

const conversations = [
  {
    id: "1",
    name: "Alex Johnson",
    role: "Senior Frontend Engineer",
    lastMessage: "Thank you! Looking forward to the interview.",
    time: "10:32 AM",
    unread: 2,
    active: true,
    avatar: "",
  },
  {
    id: "2",
    name: "Priya Sharma",
    role: "Product Manager",
    lastMessage: "I've attached my updated portfolio.",
    time: "Yesterday",
    unread: 0,
    active: false,
    avatar: "",
  },
  {
    id: "3",
    name: "Marcus Lee",
    role: "Data Scientist",
    lastMessage: "What time works best for the call?",
    time: "Yesterday",
    unread: 1,
    active: false,
    avatar: "",
  },
  {
    id: "4",
    name: "Elena Castro",
    role: "Product Manager",
    lastMessage: "Sounds great, I'll confirm by EOD.",
    time: "Mon",
    unread: 0,
    active: false,
    avatar: "",
  },
  {
    id: "5",
    name: "James Kim",
    role: "Backend Engineer",
    lastMessage: "Do you need any additional references?",
    time: "Jan 18",
    unread: 0,
    active: false,
    avatar: "",
  },
]

const messages = [
  { id: 1, sender: "them", text: "Hi Sarah, I saw the job posting for Senior Frontend Engineer and I'm very interested!", time: "10:05 AM", read: true },
  { id: 2, sender: "me", text: "Hi Alex! Thanks for reaching out. Your profile looks impressive. Could you tell me more about your experience with React and TypeScript?", time: "10:08 AM", read: true },
  { id: 3, sender: "them", text: "Absolutely! I've been working with React for 7 years and TypeScript for the last 4. I've built several large-scale applications including a design system used by 200+ engineers.", time: "10:12 AM", read: true },
  { id: 4, sender: "me", text: "That sounds excellent. We'd love to schedule a technical interview. Are you available this Thursday or Friday?", time: "10:20 AM", read: true },
  { id: 5, sender: "them", text: "Thursday works perfectly for me. What time are you thinking?", time: "10:25 AM", read: true },
  { id: 6, sender: "them", text: "Thank you! Looking forward to the interview.", time: "10:32 AM", read: false },
]

export default function MessagesPage() {
  const activeConv = conversations[0]

  return (
    <div className="h-[calc(100vh-4rem)] flex overflow-hidden">
      {/* Conversation list */}
      <div className="w-80 flex-shrink-0 border-r border-gray-200 flex flex-col bg-white">
        <div className="p-4 border-b border-gray-100">
          <h2 className="text-lg font-bold text-gray-900 mb-3">Messages</h2>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input placeholder="Search conversations..." className="pl-9 h-9" />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {conversations.map((conv) => (
            <div
              key={conv.id}
              className={`flex items-start gap-3 p-4 cursor-pointer hover:bg-gray-50 transition-colors border-b border-gray-50 ${
                conv.active ? "bg-indigo-50/70 border-l-2 border-l-indigo-500" : ""
              }`}
            >
              <div className="relative flex-shrink-0">
                <Avatar className="w-10 h-10">
                  <AvatarImage src={conv.avatar} />
                  <AvatarFallback className={`text-sm font-semibold ${conv.active ? "bg-indigo-100 text-indigo-700" : "bg-gray-100 text-gray-600"}`}>
                    {conv.name.split(" ").map((n) => n[0]).join("")}
                  </AvatarFallback>
                </Avatar>
                <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-400 rounded-full border-2 border-white" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <p className={`text-sm font-semibold truncate ${conv.active ? "text-indigo-700" : "text-gray-900"}`}>
                    {conv.name}
                  </p>
                  <span className="text-xs text-gray-400 flex-shrink-0 ml-1">{conv.time}</span>
                </div>
                <p className="text-xs text-gray-500 truncate">{conv.role}</p>
                <p className="text-xs text-gray-400 truncate mt-0.5">{conv.lastMessage}</p>
              </div>
              {conv.unread > 0 && (
                <span className="flex-shrink-0 w-5 h-5 bg-indigo-600 text-white text-xs font-bold rounded-full flex items-center justify-center">
                  {conv.unread}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Conversation thread */}
      <div className="flex-1 flex flex-col bg-gray-50">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between flex-shrink-0">
          <div className="flex items-center gap-3">
            <Avatar className="w-9 h-9">
              <AvatarFallback className="bg-indigo-100 text-indigo-700 text-sm font-semibold">
                {activeConv.name.split(" ").map((n) => n[0]).join("")}
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="text-sm font-semibold text-gray-900">{activeConv.name}</p>
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 bg-green-400 rounded-full" />
                <span className="text-xs text-gray-400">Online · {activeConv.role}</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="w-8 h-8 text-gray-500">
              <Phone className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="icon" className="w-8 h-8 text-gray-500">
              <Video className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="icon" className="w-8 h-8 text-gray-500">
              <MoreVertical className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {/* Date separator */}
          <div className="flex items-center gap-3">
            <div className="flex-1 h-px bg-gray-200" />
            <span className="text-xs text-gray-400 font-medium">Today, January 19</span>
            <div className="flex-1 h-px bg-gray-200" />
          </div>

          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.sender === "me" ? "justify-end" : "justify-start"}`}
            >
              {msg.sender === "them" && (
                <Avatar className="w-8 h-8 mr-2 flex-shrink-0 self-end">
                  <AvatarFallback className="bg-indigo-100 text-indigo-700 text-xs font-bold">AJ</AvatarFallback>
                </Avatar>
              )}
              <div className={`max-w-sm lg:max-w-md xl:max-w-lg`}>
                <div
                  className={`px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                    msg.sender === "me"
                      ? "bg-indigo-600 text-white rounded-br-sm"
                      : "bg-white text-gray-800 shadow-sm border border-gray-100 rounded-bl-sm"
                  }`}
                >
                  {msg.text}
                </div>
                <p className={`text-xs text-gray-400 mt-1 ${msg.sender === "me" ? "text-right" : "text-left"}`}>
                  {msg.time}
                  {msg.sender === "me" && (
                    <span className="ml-1">{msg.read ? "✓✓" : "✓"}</span>
                  )}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Input */}
        <div className="bg-white border-t border-gray-200 p-4 flex-shrink-0">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" className="w-9 h-9 text-gray-400 flex-shrink-0">
              <Paperclip className="w-4 h-4" />
            </Button>
            <Input
              placeholder="Type a message..."
              className="flex-1 h-10 bg-gray-50"
            />
            <Button variant="gradient" size="icon" className="w-9 h-9 flex-shrink-0">
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
