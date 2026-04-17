import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card"
import { Badge } from "@/src/components/ui/badge"
import { Avatar, AvatarFallback } from "@/src/components/ui/avatar"
import { Star, Clock } from "lucide-react"

const columns = [
  {
    stage: "Applied",
    count: 142,
    color: "bg-gray-500",
    borderColor: "border-l-gray-400",
    badge: "bg-gray-100 text-gray-700",
    cards: [
      { name: "Alex Johnson", role: "Frontend Engineer", days: 1, rating: 4, priority: "high" },
      { name: "Mia Chen", role: "Frontend Engineer", days: 2, rating: 3, priority: "medium" },
      { name: "Sam Torres", role: "Data Scientist", days: 2, rating: 2, priority: "low" },
      { name: "Jamie Lee", role: "Product Manager", days: 3, rating: 3, priority: "medium" },
    ],
  },
  {
    stage: "Screening",
    count: 67,
    color: "bg-blue-500",
    borderColor: "border-l-blue-400",
    badge: "bg-blue-100 text-blue-700",
    cards: [
      { name: "Marcus Lee", role: "Data Scientist", days: 3, rating: 3, priority: "medium" },
      { name: "Olivia Park", role: "Backend Engineer", days: 4, rating: 4, priority: "high" },
      { name: "Ben Garcia", role: "DevOps Engineer", days: 5, rating: 2, priority: "low" },
    ],
  },
  {
    stage: "Phone Screen",
    count: 34,
    color: "bg-purple-500",
    borderColor: "border-l-purple-400",
    badge: "bg-purple-100 text-purple-700",
    cards: [
      { name: "Priya Sharma", role: "Product Manager", days: 5, rating: 5, priority: "high" },
      { name: "Tyler Brooks", role: "UX Designer", days: 6, rating: 4, priority: "high" },
      { name: "Zoe Williams", role: "Frontend Engineer", days: 7, rating: 3, priority: "medium" },
      { name: "Ethan Hall", role: "Data Scientist", days: 8, rating: 4, priority: "high" },
    ],
  },
  {
    stage: "Interview",
    count: 28,
    color: "bg-indigo-500",
    borderColor: "border-l-indigo-400",
    badge: "bg-indigo-100 text-indigo-700",
    cards: [
      { name: "Elena Castro", role: "Product Manager", days: 8, rating: 4, priority: "high" },
      { name: "James Kim", role: "Backend Engineer", days: 10, rating: 4, priority: "high" },
      { name: "Aisha Patel", role: "UX Designer", days: 11, rating: 5, priority: "high" },
    ],
  },
  {
    stage: "Offer",
    count: 8,
    color: "bg-amber-500",
    borderColor: "border-l-amber-400",
    badge: "bg-amber-100 text-amber-700",
    cards: [
      { name: "Rachel Green", role: "Marketing Manager", days: 14, rating: 5, priority: "high" },
      { name: "David Nguyen", role: "Data Scientist", days: 12, rating: 4, priority: "high" },
    ],
  },
  {
    stage: "Hired",
    count: 5,
    color: "bg-green-500",
    borderColor: "border-l-green-400",
    badge: "bg-green-100 text-green-700",
    cards: [
      { name: "Chris Martin", role: "Backend Engineer", days: 30, rating: 5, priority: "high" },
      { name: "Nadia Ross", role: "Frontend Engineer", days: 25, rating: 5, priority: "high" },
    ],
  },
]

const priorityBorder: Record<string, string> = {
  high: "border-l-red-400",
  medium: "border-l-yellow-400",
  low: "border-l-gray-300",
}

export default function PipelinePage() {
  return (
    <div className="p-6 space-y-6 max-w-full">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Hiring Pipeline</h1>
          <p className="text-sm text-gray-500 mt-1">Drag candidates across stages to update their status</p>
        </div>
        <div className="flex items-center gap-3">
          <select className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500">
            <option>All Jobs</option>
            <option>Senior Frontend Engineer</option>
            <option>Product Manager</option>
            <option>Data Scientist</option>
            <option>Backend Engineer</option>
          </select>
        </div>
      </div>

      {/* Priority legend */}
      <div className="flex items-center gap-4 text-xs text-gray-500">
        <span className="font-medium">Card border priority:</span>
        {[
          { label: "High", color: "bg-red-400" },
          { label: "Medium", color: "bg-yellow-400" },
          { label: "Low", color: "bg-gray-300" },
        ].map((p) => (
          <div key={p.label} className="flex items-center gap-1.5">
            <div className={`w-3 h-3 rounded-sm ${p.color}`} />
            {p.label}
          </div>
        ))}
      </div>

      {/* Kanban board */}
      <div className="overflow-x-auto pb-4">
        <div className="flex gap-4 min-w-max">
          {columns.map((col) => (
            <div key={col.stage} className="w-64 flex-shrink-0">
              {/* Column header */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className={`w-2.5 h-2.5 rounded-full ${col.color}`} />
                  <span className="text-sm font-semibold text-gray-800">{col.stage}</span>
                </div>
                <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${col.badge}`}>{col.count}</span>
              </div>

              {/* Cards */}
              <div className="space-y-3 bg-gray-50 rounded-xl p-3 min-h-[200px]">
                {col.cards.map((card) => (
                  <Card
                    key={card.name}
                    className={`border border-gray-100 shadow-sm hover:shadow-md transition-shadow cursor-grab active:cursor-grabbing border-l-4 ${priorityBorder[card.priority]}`}
                  >
                    <CardContent className="p-3 space-y-2">
                      <div className="flex items-center gap-2.5">
                        <Avatar className="w-8 h-8 flex-shrink-0">
                          <AvatarFallback className="bg-indigo-100 text-indigo-700 text-xs font-bold">
                            {card.name.split(" ").map((n) => n[0]).join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-gray-900 truncate">{card.name}</p>
                          <p className="text-xs text-gray-500 truncate">{card.role}</p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex gap-0.5">
                          {[1, 2, 3, 4, 5].map((i) => (
                            <Star
                              key={i}
                              className={`w-3 h-3 ${i <= card.rating ? "fill-amber-400 text-amber-400" : "text-gray-200"}`}
                            />
                          ))}
                        </div>
                        <div className="flex items-center gap-1 text-xs text-gray-400">
                          <Clock className="w-3 h-3" />
                          {card.days}d
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}

                {/* Add card placeholder */}
                <button className="w-full border-2 border-dashed border-gray-200 rounded-lg py-2 text-xs text-gray-400 hover:border-indigo-300 hover:text-indigo-400 transition-colors">
                  + Add candidate
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
