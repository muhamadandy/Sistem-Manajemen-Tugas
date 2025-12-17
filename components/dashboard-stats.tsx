"use client"

import type { Task } from "@/lib/types"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ClipboardList, Clock, PlayCircle, CheckCircle2, CalendarClock } from "lucide-react"
import { isUpcoming } from "@/lib/task-utils"

interface DashboardStatsProps {
  tasks: Task[]
  userName?: string
}

export function DashboardStats({ tasks, userName }: DashboardStatsProps) {
  const totalTasks = tasks.length
  const notStarted = tasks.filter((t) => t.status === "Belum Dikerjakan").length
  const inProgress = tasks.filter((t) => t.status === "Sedang Dikerjakan").length
  const completed = tasks.filter((t) => t.status === "Selesai").length
  const upcoming = tasks.filter((t) => isUpcoming(t.deadline) && t.status !== "Selesai").length

  const stats = [
    {
      title: "Total Tugas",
      value: totalTasks,
      icon: ClipboardList,
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      title: "Belum Dikerjakan",
      value: notStarted,
      icon: Clock,
      color: "text-muted-foreground",
      bgColor: "bg-muted",
    },
    {
      title: "Sedang Dikerjakan",
      value: inProgress,
      icon: PlayCircle,
      color: "text-accent",
      bgColor: "bg-accent/10",
    },
    {
      title: "Selesai",
      value: completed,
      icon: CheckCircle2,
      color: "text-success",
      bgColor: "bg-success/10",
    },
    {
      title: "Tugas Mendatang",
      value: upcoming,
      icon: CalendarClock,
      color: "text-warning",
      bgColor: "bg-warning/10",
    },
  ]

  return (
    <div className="space-y-6">
      {userName && (
        <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg p-6 border border-border">
          <h2 className="text-2xl font-bold text-foreground mb-2">Halo, {userName}! 👋</h2>
          <p className="text-muted-foreground">Yuk kelola tugas kuliah Anda hari ini</p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.title} className="border-border hover:shadow-md transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
                <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                  <Icon className={`h-4 w-4 ${stat.color}`} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-foreground">{stat.value}</div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
