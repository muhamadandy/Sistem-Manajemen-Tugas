export type Priority = "Rendah" | "Sedang" | "Tinggi"
export type Status = "Belum Dikerjakan" | "Sedang Dikerjakan" | "Selesai"

export interface User {
  id: string
  namaLengkap: string
  nim?: string
  jurusan?: string
  email: string
  username: string
  password: string
  createdAt: string
  lastLogin?: string
}

export interface CurrentUser {
  id: string
  username: string
  namaLengkap: string
  email: string
}

export interface RegisterFormData {
  namaLengkap: string
  nim?: string
  jurusan?: string
  email: string
  username: string
  password: string
  confirmPassword: string
}

export interface LoginFormData {
  emailOrUsername: string
  password: string
}

export interface Task {
  id: string
  userId: string
  title: string
  description: string
  course: string
  deadline: string
  priority: Priority
  status: Status
  createdAt: string
}

export interface TaskFormData {
  title: string
  description: string
  course: string
  deadline: string
  priority: Priority
  status: Status
}
