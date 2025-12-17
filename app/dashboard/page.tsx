"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import type { Task, TaskFormData } from "@/lib/types"
import { loadTasks, saveTasks } from "@/lib/storage"
import { getCurrentUser, logoutUser } from "@/lib/auth-storage"
import { TaskCard } from "@/components/task-card"
import { TaskForm } from "@/components/task-form"
import { DashboardStats } from "@/components/dashboard-stats"
import { TaskFilters } from "@/components/task-filters"
import { UpcomingTasks } from "@/components/upcoming-tasks"
import { UserProfile } from "@/components/user-profile"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Plus, LayoutDashboard, ListTodo, User, LogOut } from "lucide-react"
import { isUpcoming } from "@/lib/task-utils"
import { parseISO } from "date-fns"
import { useToast } from "@/hooks/use-toast"
import { Toaster } from "@/components/ui/toaster"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

export default function DashboardPage() {
  const router = useRouter()
  const [tasks, setTasks] = useState<Task[]>([])
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingTask, setEditingTask] = useState<Task | null>(null)
  const [deleteTaskId, setDeleteTaskId] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState("dashboard")
  const [showLogoutDialog, setShowLogoutDialog] = useState(false)
  const [currentUser, setCurrentUser] = useState(getCurrentUser())

  // Filters
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState<Task["status"] | "all">("all")
  const [priorityFilter, setPriorityFilter] = useState<Task["priority"] | "all">("all")
  const [courseFilter, setCourseFilter] = useState("all")
  const [sortBy, setSortBy] = useState<"deadline" | "priority">("deadline")

  const { toast } = useToast()

  // Check authentication and load tasks
  useEffect(() => {
    const user = getCurrentUser()
    if (!user) {
      router.push("/login")
      return
    }

    setCurrentUser(user)

    // Load tasks for current user only
    const allTasks = loadTasks()
    const userTasks = allTasks.filter((task) => task.userId === user.id)
    setTasks(userTasks)
  }, [router])

  const handleAddTask = (data: TaskFormData) => {
    if (!currentUser) return

    const newTask: Task = {
      id: `task_${Date.now()}`,
      userId: currentUser.id,
      ...data,
      createdAt: new Date().toISOString(),
    }

    const allTasks = loadTasks()
    const updatedAllTasks = [...allTasks, newTask]
    saveTasks(updatedAllTasks)

    setTasks([...tasks, newTask])
    setIsFormOpen(false)
    toast({
      title: "Berhasil!",
      description: "Tugas berhasil ditambahkan!",
    })
  }

  const handleEditTask = (data: TaskFormData) => {
    if (!editingTask || !currentUser) return

    const updatedTask = { ...editingTask, ...data }
    const userTasks = tasks.map((task) => (task.id === editingTask.id ? updatedTask : task))
    setTasks(userTasks)

    const allTasks = loadTasks()
    const updatedAllTasks = allTasks.map((task) => (task.id === editingTask.id ? updatedTask : task))
    saveTasks(updatedAllTasks)

    setEditingTask(null)
    setIsFormOpen(false)
    toast({
      title: "Berhasil!",
      description: "Tugas berhasil diperbarui!",
    })
  }

  const handleDeleteTask = (taskId: string) => {
    setDeleteTaskId(taskId)
  }

  const confirmDelete = () => {
    if (!deleteTaskId) return

    const userTasks = tasks.filter((task) => task.id !== deleteTaskId)
    setTasks(userTasks)

    const allTasks = loadTasks()
    const updatedAllTasks = allTasks.filter((task) => task.id !== deleteTaskId)
    saveTasks(updatedAllTasks)

    setDeleteTaskId(null)
    toast({
      title: "Berhasil!",
      description: "Tugas berhasil dihapus!",
      variant: "destructive",
    })
  }

  const handleStatusChange = (taskId: string, status: Task["status"]) => {
    const userTasks = tasks.map((task) => (task.id === taskId ? { ...task, status } : task))
    setTasks(userTasks)

    const allTasks = loadTasks()
    const updatedAllTasks = allTasks.map((task) => (task.id === taskId ? { ...task, status } : task))
    saveTasks(updatedAllTasks)
  }

  const handleLogout = () => {
    logoutUser()
    toast({
      title: "Berhasil keluar",
      description: "Sampai jumpa lagi!",
    })
    router.push("/login")
  }

  const openEditForm = (task: Task) => {
    setEditingTask(task)
    setIsFormOpen(true)
  }

  const closeForm = () => {
    setIsFormOpen(false)
    setEditingTask(null)
  }

  const openAddForm = () => {
    setEditingTask(null)
    setIsFormOpen(true)
  }

  // Get user initials for avatar
  const getUserInitials = () => {
    if (!currentUser) return "?"
    return currentUser.namaLengkap
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2)
  }

  // Get unique courses
  const courses = Array.from(new Set(tasks.map((task) => task.course)))

  // Filter and sort tasks
  const filteredTasks = tasks
    .filter((task) => {
      const matchesSearch =
        task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        task.course.toLowerCase().includes(searchQuery.toLowerCase()) ||
        task.description.toLowerCase().includes(searchQuery.toLowerCase())

      const matchesStatus = statusFilter === "all" || task.status === statusFilter
      const matchesPriority = priorityFilter === "all" || task.priority === priorityFilter
      const matchesCourse = courseFilter === "all" || task.course === courseFilter

      return matchesSearch && matchesStatus && matchesPriority && matchesCourse
    })
    .sort((a, b) => {
      if (sortBy === "deadline") {
        return parseISO(a.deadline).getTime() - parseISO(b.deadline).getTime()
      } else {
        const priorityOrder = { Tinggi: 0, Sedang: 1, Rendah: 2 }
        return priorityOrder[a.priority] - priorityOrder[b.priority]
      }
    })

  const upcomingTasks = tasks
    .filter((task) => isUpcoming(task.deadline) && task.status !== "Selesai")
    .sort((a, b) => parseISO(a.deadline).getTime() - parseISO(b.deadline).getTime())

  const clearFilters = () => {
    setSearchQuery("")
    setStatusFilter("all")
    setPriorityFilter("all")
    setCourseFilter("all")
    setSortBy("deadline")
  }

  if (!currentUser) {
    return null
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Students Task Manager</h1>
              <p className="text-sm text-muted-foreground">Halo, {currentUser.namaLengkap}!</p>
            </div>
            <div className="flex items-center gap-4">
              <Button
                onClick={openAddForm}
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90"
              >
                <Plus className="h-5 w-5 mr-2" />
                Tambah Tugas Baru
              </Button>
              <div className="flex items-center gap-3 border-l pl-4">
                <Avatar className="h-10 w-10">
                  <AvatarFallback className="bg-primary text-primary-foreground">{getUserInitials()}</AvatarFallback>
                </Avatar>
                <div className="hidden md:block">
                  <p className="text-sm font-medium">{currentUser.namaLengkap}</p>
                  <p className="text-xs text-muted-foreground">@{currentUser.username}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="mb-8 bg-muted">
            <TabsTrigger value="dashboard" className="gap-2">
              <LayoutDashboard className="h-4 w-4" />
              Dasbor
            </TabsTrigger>
            <TabsTrigger value="tasks" className="gap-2">
              <ListTodo className="h-4 w-4" />
              Semua Tugas
            </TabsTrigger>
            <TabsTrigger value="profile" className="gap-2">
              <User className="h-4 w-4" />
              Profil Saya
            </TabsTrigger>
            <TabsTrigger value="logout" onClick={() => setShowLogoutDialog(true)} className="gap-2 text-destructive">
              <LogOut className="h-4 w-4" />
              Keluar
            </TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="space-y-8">
            <DashboardStats tasks={tasks} userName={currentUser.namaLengkap} />
            <UpcomingTasks tasks={upcomingTasks} />
          </TabsContent>

          <TabsContent value="tasks" className="space-y-6">
            <TaskFilters
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              statusFilter={statusFilter}
              onStatusFilterChange={setStatusFilter}
              priorityFilter={priorityFilter}
              onPriorityFilterChange={setPriorityFilter}
              courseFilter={courseFilter}
              onCourseFilterChange={setCourseFilter}
              sortBy={sortBy}
              onSortByChange={setSortBy}
              courses={courses}
              onClearFilters={clearFilters}
            />

            {filteredTasks.length === 0 ? (
              <div className="text-center py-16">
                <p className="text-muted-foreground text-lg">Tidak ada tugas ditemukan</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredTasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onEdit={openEditForm}
                    onDelete={handleDeleteTask}
                    onStatusChange={handleStatusChange}
                  />
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="profile">
            <UserProfile />
          </TabsContent>
        </Tabs>
      </main>

      {/* Task Form Dialog */}
      <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <TaskForm
            task={editingTask || undefined}
            onSubmit={editingTask ? handleEditTask : handleAddTask}
            onCancel={closeForm}
          />
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={!!deleteTaskId} onOpenChange={() => setDeleteTaskId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Hapus Tugas</AlertDialogTitle>
            <AlertDialogDescription>
              Apakah Anda yakin ingin menghapus tugas ini? Tindakan ini tidak dapat dibatalkan.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Batal</AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Hapus
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Logout Confirmation Dialog */}
      <AlertDialog open={showLogoutDialog} onOpenChange={setShowLogoutDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Keluar dari Akun</AlertDialogTitle>
            <AlertDialogDescription>Yakin ingin keluar dari akun Anda?</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Batal</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleLogout}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Keluar
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <Toaster />
    </div>
  )
}
