"use client"

import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, X } from "lucide-react"
import type { Priority, Status } from "@/lib/types"

interface TaskFiltersProps {
  searchQuery: string
  onSearchChange: (query: string) => void
  statusFilter: Status | "all"
  onStatusFilterChange: (status: Status | "all") => void
  priorityFilter: Priority | "all"
  onPriorityFilterChange: (priority: Priority | "all") => void
  courseFilter: string
  onCourseFilterChange: (course: string) => void
  sortBy: "deadline" | "priority"
  onSortByChange: (sortBy: "deadline" | "priority") => void
  courses: string[]
  onClearFilters: () => void
}

export function TaskFilters({
  searchQuery,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  priorityFilter,
  onPriorityFilterChange,
  courseFilter,
  onCourseFilterChange,
  sortBy,
  onSortByChange,
  courses,
  onClearFilters,
}: TaskFiltersProps) {
  return (
    <div className="space-y-4">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Cari tugas atau mata kuliah..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-10 bg-card"
        />
      </div>

      <div className="flex flex-wrap gap-3">
        <Select value={statusFilter} onValueChange={onStatusFilterChange}>
          <SelectTrigger className="w-[180px] bg-card">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Semua Status</SelectItem>
            <SelectItem value="Belum Dikerjakan">Belum Dikerjakan</SelectItem>
            <SelectItem value="Sedang Dikerjakan">Sedang Dikerjakan</SelectItem>
            <SelectItem value="Selesai">Selesai</SelectItem>
          </SelectContent>
        </Select>

        <Select value={priorityFilter} onValueChange={onPriorityFilterChange}>
          <SelectTrigger className="w-[180px] bg-card">
            <SelectValue placeholder="Prioritas" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Semua Prioritas</SelectItem>
            <SelectItem value="Tinggi">Tinggi</SelectItem>
            <SelectItem value="Sedang">Sedang</SelectItem>
            <SelectItem value="Rendah">Rendah</SelectItem>
          </SelectContent>
        </Select>

        <Select value={courseFilter} onValueChange={onCourseFilterChange}>
          <SelectTrigger className="w-[200px] bg-card">
            <SelectValue placeholder="Mata Kuliah" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Semua Mata Kuliah</SelectItem>
            {courses.map((course) => (
              <SelectItem key={course} value={course}>
                {course}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={sortBy} onValueChange={onSortByChange}>
          <SelectTrigger className="w-[180px] bg-card">
            <SelectValue placeholder="Urutkan" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="deadline">Deadline Terdekat</SelectItem>
            <SelectItem value="priority">Prioritas Tertinggi</SelectItem>
          </SelectContent>
        </Select>

        <Button variant="outline" size="icon" onClick={onClearFilters} title="Bersihkan Filter">
          <X className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}
