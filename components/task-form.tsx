"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import type { Task, TaskFormData, Priority, Status } from "@/lib/types"
import { X } from "lucide-react"

interface TaskFormProps {
  task?: Task
  onSubmit: (data: TaskFormData) => void
  onCancel: () => void
}

export function TaskForm({ task, onSubmit, onCancel }: TaskFormProps) {
  const [formData, setFormData] = useState<TaskFormData>({
    title: task?.title || "",
    description: task?.description || "",
    course: task?.course || "",
    deadline: task?.deadline || "",
    priority: task?.priority || "Sedang",
    status: task?.status || "Belum Dikerjakan",
  })

  const [errors, setErrors] = useState<Record<string, string>>({})

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {}

    if (!formData.title.trim()) {
      newErrors.title = "Judul tugas harus diisi"
    }

    if (!formData.course.trim()) {
      newErrors.course = "Mata kuliah harus diisi"
    }

    if (!formData.deadline) {
      newErrors.deadline = "Deadline harus diisi"
    }

    if (!formData.priority) {
      newErrors.priority = "Prioritas harus dipilih"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (validate()) {
      onSubmit(formData)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-foreground">{task ? "Edit Tugas" : "Tambah Tugas Baru"}</h2>
        <Button type="button" variant="ghost" size="icon" onClick={onCancel}>
          <X className="h-5 w-5" />
        </Button>
      </div>

      <div className="space-y-2">
        <Label htmlFor="title" className="text-foreground">
          Judul Tugas <span className="text-destructive">*</span>
        </Label>
        <Input
          id="title"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          placeholder="Masukkan judul tugas"
          className={errors.title ? "border-destructive" : ""}
        />
        {errors.title && <p className="text-sm text-destructive">{errors.title}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="description" className="text-foreground">
          Deskripsi
        </Label>
        <Textarea
          id="description"
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          placeholder="Masukkan deskripsi tugas"
          rows={3}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="course" className="text-foreground">
          Mata Kuliah <span className="text-destructive">*</span>
        </Label>
        <Input
          id="course"
          value={formData.course}
          onChange={(e) => setFormData({ ...formData, course: e.target.value })}
          placeholder="Masukkan mata kuliah"
          className={errors.course ? "border-destructive" : ""}
        />
        {errors.course && <p className="text-sm text-destructive">{errors.course}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="deadline" className="text-foreground">
          Deadline <span className="text-destructive">*</span>
        </Label>
        <Input
          id="deadline"
          type="date"
          value={formData.deadline}
          onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
          className={errors.deadline ? "border-destructive" : ""}
        />
        {errors.deadline && <p className="text-sm text-destructive">{errors.deadline}</p>}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="priority" className="text-foreground">
            Prioritas <span className="text-destructive">*</span>
          </Label>
          <Select
            value={formData.priority}
            onValueChange={(value) => setFormData({ ...formData, priority: value as Priority })}
          >
            <SelectTrigger id="priority" className={errors.priority ? "border-destructive" : ""}>
              <SelectValue placeholder="Pilih prioritas" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Rendah">Rendah</SelectItem>
              <SelectItem value="Sedang">Sedang</SelectItem>
              <SelectItem value="Tinggi">Tinggi</SelectItem>
            </SelectContent>
          </Select>
          {errors.priority && <p className="text-sm text-destructive">{errors.priority}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="status" className="text-foreground">
            Status
          </Label>
          <Select
            value={formData.status}
            onValueChange={(value) => setFormData({ ...formData, status: value as Status })}
          >
            <SelectTrigger id="status">
              <SelectValue placeholder="Pilih status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Belum Dikerjakan">Belum Dikerjakan</SelectItem>
              <SelectItem value="Sedang Dikerjakan">Sedang Dikerjakan</SelectItem>
              <SelectItem value="Selesai">Selesai</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex gap-3 pt-4">
        <Button type="submit" className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90">
          {task ? "Simpan Perubahan" : "Tambah Tugas"}
        </Button>
        <Button type="button" variant="outline" onClick={onCancel} className="flex-1 bg-transparent">
          Batal
        </Button>
      </div>
    </form>
  )
}
