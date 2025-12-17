"use client"

import type { Task } from "@/lib/types"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { formatDate, getDeadlineStatus } from "@/lib/task-utils"
import { Calendar, BookOpen } from "lucide-react"

interface UpcomingTasksProps {
  tasks: Task[]
}

export function UpcomingTasks({ tasks }: UpcomingTasksProps) {
  if (tasks.length === 0) {
    return (
      <Card className="border-border">
        <CardHeader>
          <CardTitle className="text-foreground">Tugas Mendatang</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground text-center py-8">Tidak ada tugas mendatang</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="border-border">
      <CardHeader>
        <CardTitle className="text-foreground">Tugas Mendatang (7 Hari)</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {tasks.map((task) => {
            const deadlineStatus = getDeadlineStatus(task.deadline, task.status)
            return (
              <div
                key={task.id}
                className="flex items-start gap-3 p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
              >
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-foreground mb-1 line-clamp-1">{task.title}</h4>
                  <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <BookOpen className="h-3 w-3" />
                      <span className="line-clamp-1">{task.course}</span>
                    </div>
                    <span>•</span>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      <span>{formatDate(task.deadline)}</span>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  {deadlineStatus === "overdue" && (
                    <Badge variant="destructive" className="text-xs">
                      Terlambat
                    </Badge>
                  )}
                  {deadlineStatus === "soon" && <Badge className="text-xs bg-warning text-foreground">Segera</Badge>}
                  <Badge variant="outline" className="text-xs">
                    {task.priority}
                  </Badge>
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
