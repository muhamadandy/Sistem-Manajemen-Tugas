import type { User, CurrentUser, Task } from "./types"

const USERS_KEY = "users"
const CURRENT_USER_KEY = "currentUser"
const TASKS_KEY = "student-tasks"

// User Management
export const loadUsers = (): User[] => {
  if (typeof window === "undefined") return []
  try {
    const stored = localStorage.getItem(USERS_KEY)
    return stored ? JSON.parse(stored) : []
  } catch (error) {
    console.error("Error loading users:", error)
    return []
  }
}

export const saveUsers = (users: User[]): void => {
  if (typeof window === "undefined") return
  try {
    localStorage.setItem(USERS_KEY, JSON.stringify(users))
  } catch (error) {
    console.error("Error saving users:", error)
  }
}

// Simple password encoding (for demo only - production should use bcrypt)
export const encodePassword = (password: string): string => {
  return btoa(password)
}

export const decodePassword = (encodedPassword: string): string => {
  try {
    return atob(encodedPassword)
  } catch {
    return ""
  }
}

// Session Management
export const getCurrentUser = (): CurrentUser | null => {
  if (typeof window === "undefined") return null
  try {
    const stored = localStorage.getItem(CURRENT_USER_KEY)
    return stored ? JSON.parse(stored) : null
  } catch (error) {
    console.error("Error loading current user:", error)
    return null
  }
}

export const setCurrentUser = (user: CurrentUser): void => {
  if (typeof window === "undefined") return
  try {
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user))
  } catch (error) {
    console.error("Error saving current user:", error)
  }
}

export const clearCurrentUser = (): void => {
  if (typeof window === "undefined") return
  try {
    localStorage.removeItem(CURRENT_USER_KEY)
  } catch (error) {
    console.error("Error clearing current user:", error)
  }
}

// Authentication Functions
export const registerUser = (
  namaLengkap: string,
  email: string,
  username: string,
  password: string,
  nim?: string,
  jurusan?: string,
): { success: boolean; error?: string; user?: User } => {
  const users = loadUsers()

  // Check if username already exists
  if (users.some((u) => u.username === username)) {
    return { success: false, error: "Username sudah digunakan" }
  }

  // Check if email already exists
  if (users.some((u) => u.email === email)) {
    return { success: false, error: "Email sudah terdaftar" }
  }

  const newUser: User = {
    id: `user_${Date.now()}`,
    namaLengkap,
    nim,
    jurusan,
    email,
    username,
    password: encodePassword(password),
    createdAt: new Date().toISOString(),
  }

  users.push(newUser)
  saveUsers(users)

  return { success: true, user: newUser }
}

export const loginUser = (
  emailOrUsername: string,
  password: string,
): { success: boolean; error?: string; user?: CurrentUser } => {
  const users = loadUsers()

  const user = users.find((u) => u.email === emailOrUsername || u.username === emailOrUsername)

  if (!user) {
    return { success: false, error: "Email atau password salah!" }
  }

  if (decodePassword(user.password) !== password) {
    return { success: false, error: "Email atau password salah!" }
  }

  // Update last login
  const updatedUsers = users.map((u) => (u.id === user.id ? { ...u, lastLogin: new Date().toISOString() } : u))
  saveUsers(updatedUsers)

  const currentUser: CurrentUser = {
    id: user.id,
    username: user.username,
    namaLengkap: user.namaLengkap,
    email: user.email,
  }

  setCurrentUser(currentUser)

  return { success: true, user: currentUser }
}

export const logoutUser = (): void => {
  clearCurrentUser()
}

export const updateUserProfile = (
  userId: string,
  updates: { namaLengkap?: string; nim?: string; jurusan?: string },
): { success: boolean; error?: string } => {
  const users = loadUsers()
  const userIndex = users.findIndex((u) => u.id === userId)

  if (userIndex === -1) {
    return { success: false, error: "User tidak ditemukan" }
  }

  users[userIndex] = { ...users[userIndex], ...updates }
  saveUsers(users)

  // Update current user session
  const currentUser = getCurrentUser()
  if (currentUser && currentUser.id === userId && updates.namaLengkap) {
    setCurrentUser({ ...currentUser, namaLengkap: updates.namaLengkap })
  }

  return { success: true }
}

export const changePassword = (
  userId: string,
  oldPassword: string,
  newPassword: string,
): { success: boolean; error?: string } => {
  const users = loadUsers()
  const user = users.find((u) => u.id === userId)

  if (!user) {
    return { success: false, error: "User tidak ditemukan" }
  }

  if (decodePassword(user.password) !== oldPassword) {
    return { success: false, error: "Password lama salah" }
  }

  const updatedUsers = users.map((u) => (u.id === userId ? { ...u, password: encodePassword(newPassword) } : u))
  saveUsers(updatedUsers)

  return { success: true }
}

export const getUserById = (userId: string): User | null => {
  const users = loadUsers()
  return users.find((u) => u.id === userId) || null
}

// Initialize sample users
export const initializeSampleUsers = (): void => {
  const users = loadUsers()
  if (users.length > 0) return

  const sampleUsers: User[] = [
    {
      id: "user_1",
      namaLengkap: "Ahmad Rizki",
      nim: "210101001",
      jurusan: "Teknik Informatika",
      email: "ahmad@student.ac.id",
      username: "ahmad",
      password: encodePassword("123456"),
      createdAt: new Date().toISOString(),
    },
    {
      id: "user_2",
      namaLengkap: "Siti Nurhaliza",
      nim: "210101002",
      jurusan: "Sistem Informasi",
      email: "siti@student.ac.id",
      username: "siti",
      password: encodePassword("123456"),
      createdAt: new Date().toISOString(),
    },
    {
      id: "user_3",
      namaLengkap: "Budi Santoso",
      nim: "210101003",
      jurusan: "Teknik Komputer",
      email: "budi@student.ac.id",
      username: "budi",
      password: encodePassword("123456"),
      createdAt: new Date().toISOString(),
    },
  ]

  saveUsers(sampleUsers)

  // Create sample tasks for each user
  const sampleTasks: Task[] = [
    // Ahmad's tasks
    {
      id: "task_1",
      userId: "user_1",
      title: "Tugas Matematika Diskrit",
      description: "Mengerjakan soal Graf dan Tree",
      course: "Matematika Diskrit",
      deadline: "2024-12-20",
      priority: "Tinggi",
      status: "Belum Dikerjakan",
      createdAt: new Date().toISOString(),
    },
    {
      id: "task_2",
      userId: "user_1",
      title: "Project Web Programming",
      description: "Membuat aplikasi CRUD dengan React",
      course: "Pemrograman Web",
      deadline: "2024-12-25",
      priority: "Tinggi",
      status: "Sedang Dikerjakan",
      createdAt: new Date().toISOString(),
    },
    {
      id: "task_3",
      userId: "user_1",
      title: "Essay Bahasa Inggris",
      description: "Menulis essay tentang teknologi AI",
      course: "Bahasa Inggris",
      deadline: "2024-12-18",
      priority: "Sedang",
      status: "Sedang Dikerjakan",
      createdAt: new Date().toISOString(),
    },
    // Siti's tasks
    {
      id: "task_4",
      userId: "user_2",
      title: "Laporan Praktikum Database",
      description: "Dokumentasi praktikum SQL dan normalisasi",
      course: "Basis Data",
      deadline: "2024-12-15",
      priority: "Sedang",
      status: "Selesai",
      createdAt: new Date().toISOString(),
    },
    {
      id: "task_5",
      userId: "user_2",
      title: "Presentasi Jaringan Komputer",
      description: "Membuat slide tentang protokol TCP/IP",
      course: "Jaringan Komputer",
      deadline: "2024-12-22",
      priority: "Rendah",
      status: "Belum Dikerjakan",
      createdAt: new Date().toISOString(),
    },
    // Budi's tasks
    {
      id: "task_6",
      userId: "user_3",
      title: "Tugas Struktur Data",
      description: "Implementasi Binary Search Tree",
      course: "Struktur Data",
      deadline: "2024-12-19",
      priority: "Tinggi",
      status: "Sedang Dikerjakan",
      createdAt: new Date().toISOString(),
    },
    {
      id: "task_7",
      userId: "user_3",
      title: "Quiz Algoritma",
      description: "Persiapan quiz sorting dan searching",
      course: "Algoritma",
      deadline: "2024-12-17",
      priority: "Tinggi",
      status: "Belum Dikerjakan",
      createdAt: new Date().toISOString(),
    },
    {
      id: "task_8",
      userId: "user_3",
      title: "Laporan Sistem Operasi",
      description: "Menulis laporan tentang proses scheduling",
      course: "Sistem Operasi",
      deadline: "2024-12-24",
      priority: "Sedang",
      status: "Belum Dikerjakan",
      createdAt: new Date().toISOString(),
    },
    {
      id: "task_9",
      userId: "user_3",
      title: "Project Arsitektur Komputer",
      description: "Membuat simulasi CPU pipeline",
      course: "Arsitektur Komputer",
      deadline: "2024-12-28",
      priority: "Rendah",
      status: "Belum Dikerjakan",
      createdAt: new Date().toISOString(),
    },
  ]

  localStorage.setItem(TASKS_KEY, JSON.stringify(sampleTasks))
}
