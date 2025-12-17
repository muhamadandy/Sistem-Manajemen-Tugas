import type { Task } from "./types"

const STORAGE_KEY = "student-tasks"

export const loadTasks = (): Task[] => {
  if (typeof window === "undefined") return []

  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored ? JSON.parse(stored) : []
  } catch (error) {
    console.error("Error loading tasks:", error)
    return []
  }
}

export const saveTasks = (tasks: Task[]): void => {
  if (typeof window === "undefined") return

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  } catch (error) {
    console.error("Error saving tasks:", error)
  }
}

export const getSampleTasks = (): Task[] => {
  // Note: In the authenticated version, sample tasks are created via initializeSampleUsers
  // This function is kept for test compatibility
  return [
    {
      id: "1",
      userId: "user_demo",
      title: "Tugas Matematika Diskrit",
      description: "Mengerjakan soal Graf dan Tree",
      course: "Matematika Diskrit",
      deadline: "2024-12-20",
      priority: "Tinggi",
      status: "Belum Dikerjakan",
      createdAt: new Date().toISOString(),
    },
    {
      id: "2",
      userId: "user_demo",
      title: "Project Web Programming",
      description: "Membuat aplikasi CRUD dengan React",
      course: "Pemrograman Web",
      deadline: "2024-12-25",
      priority: "Tinggi",
      status: "Sedang Dikerjakan",
      createdAt: new Date().toISOString(),
    },
    {
      id: "3",
      userId: "user_demo",
      title: "Essay Bahasa Inggris",
      description: "Menulis essay tentang teknologi AI",
      course: "Bahasa Inggris",
      deadline: "2024-12-18",
      priority: "Sedang",
      status: "Sedang Dikerjakan",
      createdAt: new Date().toISOString(),
    },
    {
      id: "4",
      userId: "user_demo",
      title: "Laporan Praktikum Database",
      description: "Dokumentasi praktikum SQL dan normalisasi",
      course: "Basis Data",
      deadline: "2024-12-15",
      priority: "Sedang",
      status: "Selesai",
      createdAt: new Date().toISOString(),
    },
    {
      id: "5",
      userId: "user_demo",
      title: "Presentasi Jaringan Komputer",
      description: "Membuat slide tentang protokol TCP/IP",
      course: "Jaringan Komputer",
      deadline: "2024-12-22",
      priority: "Rendah",
      status: "Belum Dikerjakan",
      createdAt: new Date().toISOString(),
    },
  ]
}
