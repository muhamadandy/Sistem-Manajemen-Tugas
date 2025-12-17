"use client"

import type { Task } from "@/lib/types"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Pencil, Trash2, Calendar, BookOpen } from "lucide-react"
import { formatDate, getDeadlineStatus } from "@/lib/task-utils"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface TaskCardProps {
  task: Task
  onEdit: (task: Task) => void
  onDelete: (taskId: string) => void
  onStatusChange: (taskId: string, status: Task["status"]) => void
}

export function TaskCard({ task, onEdit, onDelete, onStatusChange }: TaskCardProps) {
  const deadlineStatus = getDeadlineStatus(task.deadline, task.status)

  const priorityColors = {
    Tinggi: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
    Sedang: "bg-warning text-foreground hover:bg-warning/90",
    Rendah: "bg-success text-white hover:bg-success/90",
  }

  const statusColors = {
    "Belum Dikerjakan": "bg-muted text-muted-foreground",
    "Sedang Dikerjakan": "bg-accent text-accent-foreground",
    Selesai: "bg-success text-white",
  }

  return (
    <Card className="hover:shadow-lg transition-all duration-200 border-border">
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-lg font-semibold text-foreground line-clamp-2 flex-1 text-balance">{task.title}</h3>
          <Badge className={priorityColors[task.priority]}>{task.priority}</Badge>
        </div>

        {task.description && <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{task.description}</p>}

        <div className="flex flex-col gap-2 mb-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <BookOpen className="h-4 w-4" />
            <span>{task.course}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <span className="text-foreground">{formatDate(task.deadline)}</span>
            {deadlineStatus === "overdue" && (
              <Badge variant="destructive" className="ml-auto">
                Terlambat
              </Badge>
            )}
            {deadlineStatus === "soon" && <Badge className="ml-auto bg-warning text-foreground">Segera</Badge>}
          </div>
        </div>

        <div className="mb-4">
          <Select value={task.status} onValueChange={(value) => onStatusChange(task.id, value as Task["status"])}>
            <SelectTrigger className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Belum Dikerjakan">Belum Dikerjakan</SelectItem>
              <SelectItem value="Sedang Dikerjakan">Sedang Dikerjakan</SelectItem>
              <SelectItem value="Selesai">Selesai</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardContent>

      <CardFooter className="p-6 pt-0 flex gap-2">
        <Button variant="outline" size="sm" onClick={() => onEdit(task)} className="flex-1">
          <Pencil className="h-4 w-4 mr-2" />
          Edit
        </Button>
        <Button variant="destructive" size="sm" onClick={() => onDelete(task.id)} className="flex-1">
          <Trash2 className="h-4 w-4 mr-2" />
          Hapus
        </Button>
      </CardFooter>
    </Card>
  )
}
