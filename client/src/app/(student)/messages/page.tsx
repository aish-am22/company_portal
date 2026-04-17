import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Avatar, AvatarFallback } from "@/src/components/ui/avatar";
import { Badge } from "@/src/components/ui/badge";
import { Search, Send, Paperclip, MoreVertical, Phone, Video, ArrowLeft, CheckCheck } from "lucide-react";

const conversations = [
  {
    id: "1",
    name: "Sarah Chen",
    role: "Technical Recruiter",
    company: "Google",
    avatar: "SC",
    color: "bg-blue-500",
    lastMessage: "That sounds great! Can you come in for an onsite interview next Tuesday?",
    time: "2m ago",
    unread: 2,
    online: true,
  },
  {
    id: "2",
    name: "Marcus Johnson",
    role: "Engineering Manager",
    company: "Stripe",
    avatar: "MJ",
    color: "bg-violet-600",
    lastMessage: "We'd like to move forward with your application. Are you still interested?",
    time: "1h ago",
    unread: 1,
    online: false,
  },
  {
    id: "3",
    name: "Priya Patel",
    role: "HR Specialist",
    company: "Meta",
    avatar: "PP",
    color: "bg-pink-500",
    lastMessage: "Thank you for completing the take-home assessment. The team loved it!",
    time: "3h ago",
    unread: 0,
    online: true,
  },
  {
    id: "4",
    name: "David Kim",
    role: "Senior Recruiter",
    company: "Figma",
    avatar: "DK",
    color: "bg-orange-500",
    lastMessage: "We've reviewed your portfolio and we're very impressed.",
    time: "Yesterday",
    unread: 0,
    online: false,
  },
];

const activeMessages = [
  {
    id: "1",
    sender: "Sarah Chen",
    content: "Hi Alex! I came across your profile on our platform and I'm really impressed by your experience at Stripe and your portfolio projects.",
    time: "10:15 AM",
    isMe: false,
  },
  {
    id: "2",
    sender: "Me",
    content: "Hi Sarah! Thank you so much, I'm really excited about the opportunity at Google. I've been following the team's work for a while now.",
    time: "10:22 AM",
    isMe: true,
  },
  {
    id: "3",
    sender: "Sarah Chen",
    content: "That's great to hear! We have an opening for a Software Engineer position on our Core Infrastructure team. Based on your background, I think you'd be an excellent fit. Would you be open to a 30-minute intro call this week?",
    time: "10:25 AM",
    isMe: false,
  },
  {
    id: "4",
    sender: "Me",
    content: "Absolutely! I'm very interested. I'm available Thursday or Friday afternoon. Would either of those work for you?",
    time: "10:31 AM",
    isMe: true,
  },
  {
    id: "5",
    sender: "Sarah Chen",
    content: "That sounds great! Can you come in for an onsite interview next Tuesday? We'll have you meet with the team — about 4 rounds of technical interviews. We'll cover algorithms, system design, and a behavioral round. We'll send a calendar invite once confirmed.",
    time: "10:45 AM",
    isMe: false,
  },
];

export default function MessagesPage() {
  const active = conversations[0];

  return (
    <div className="h-[calc(100vh-4rem)] bg-gray-50 flex">

      {/* Sidebar */}
      <div className="w-80 flex-shrink-0 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-4 border-b border-gray-100">
          <h2 className="text-lg font-bold text-gray-900 mb-3">Messages</h2>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input placeholder="Search conversations..." className="pl-9 h-9 text-sm bg-gray-50 border-gray-200" />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {conversations.map((conv) => (
            <div
              key={conv.id}
              className={`flex items-start gap-3 px-4 py-4 cursor-pointer border-b border-gray-50 hover:bg-gray-50 transition-colors ${conv.id === "1" ? "bg-blue-50 border-l-2 border-l-blue-600" : ""}`}
            >
              <div className="relative flex-shrink-0">
                <Avatar className="w-11 h-11">
                  <AvatarFallback className={`${conv.color} text-white font-semibold text-sm`}>
                    {conv.avatar}
                  </AvatarFallback>
                </Avatar>
                {conv.online && (
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-400 border-2 border-white rounded-full" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-gray-900 truncate">{conv.name}</p>
                  <span className="text-xs text-gray-400 flex-shrink-0 ml-2">{conv.time}</span>
                </div>
                <p className="text-xs text-blue-600 font-medium">{conv.company} · {conv.role}</p>
                <p className="text-xs text-gray-500 truncate mt-0.5">{conv.lastMessage}</p>
              </div>
              {conv.unread > 0 && (
                <div className="flex-shrink-0 w-5 h-5 rounded-full bg-blue-600 flex items-center justify-center">
                  <span className="text-white text-xs font-bold">{conv.unread}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Chat Header */}
        <div className="bg-white border-b border-gray-200 px-5 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors lg:hidden">
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div className="relative">
              <Avatar className="w-10 h-10">
                <AvatarFallback className={`${active.color} text-white font-semibold text-sm`}>
                  {active.avatar}
                </AvatarFallback>
              </Avatar>
              {active.online && (
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-400 border-2 border-white rounded-full" />
              )}
            </div>
            <div>
              <p className="font-semibold text-gray-900 text-sm">{active.name}</p>
              <p className="text-xs text-gray-500">{active.role} at {active.company}</p>
            </div>
            {active.online && <Badge variant="success" className="text-xs py-0 ml-2">Online</Badge>}
          </div>
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="sm" className="p-2">
              <Phone className="w-4 h-4 text-gray-500" />
            </Button>
            <Button variant="ghost" size="sm" className="p-2">
              <Video className="w-4 h-4 text-gray-500" />
            </Button>
            <Button variant="ghost" size="sm" className="p-2">
              <MoreVertical className="w-4 h-4 text-gray-500" />
            </Button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-5 py-6 space-y-4 bg-gray-50">
          {/* Date divider */}
          <div className="flex items-center gap-3">
            <div className="flex-1 h-px bg-gray-200" />
            <span className="text-xs text-gray-400 bg-gray-100 px-3 py-1 rounded-full">Today</span>
            <div className="flex-1 h-px bg-gray-200" />
          </div>

          {activeMessages.map((msg) => (
            <div key={msg.id} className={`flex items-end gap-3 ${msg.isMe ? "flex-row-reverse" : ""}`}>
              {!msg.isMe && (
                <Avatar className="w-8 h-8 flex-shrink-0">
                  <AvatarFallback className={`${active.color} text-white text-xs font-semibold`}>
                    {active.avatar}
                  </AvatarFallback>
                </Avatar>
              )}
              <div className={`max-w-[70%] ${msg.isMe ? "items-end" : "items-start"} flex flex-col gap-1`}>
                <div
                  className={`px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                    msg.isMe
                      ? "bg-blue-600 text-white rounded-br-sm"
                      : "bg-white text-gray-800 shadow-sm border border-gray-100 rounded-bl-sm"
                  }`}
                >
                  {msg.content}
                </div>
                <div className={`flex items-center gap-1 ${msg.isMe ? "flex-row-reverse" : ""}`}>
                  <span className="text-xs text-gray-400">{msg.time}</span>
                  {msg.isMe && <CheckCheck className="w-3.5 h-3.5 text-blue-400" />}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Message Input */}
        <div className="bg-white border-t border-gray-200 px-4 py-3">
          <div className="flex items-center gap-2 bg-gray-50 rounded-2xl px-4 py-2 border border-gray-200 focus-within:border-blue-300 focus-within:ring-1 focus-within:ring-blue-100 transition-all">
            <button className="text-gray-400 hover:text-gray-600 flex-shrink-0">
              <Paperclip className="w-5 h-5" />
            </button>
            <input
              type="text"
              placeholder="Type a message..."
              className="flex-1 bg-transparent text-sm outline-none text-gray-700 placeholder-gray-400"
            />
            <Button size="sm" variant="gradient" className="rounded-xl px-4 gap-1.5 flex-shrink-0">
              <Send className="w-3.5 h-3.5" /> Send
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
