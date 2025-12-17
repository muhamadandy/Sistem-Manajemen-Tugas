import type { Task } from "./types"
import { differenceInDays, parseISO, isPast } from "date-fns"

export const isOverdue = (deadline: string): boolean => {
  return isPast(parseISO(deadline)) && !isToday(deadline)
}

export const isToday = (deadline: string): boolean => {
  const today = new Date()
  const taskDate = parseISO(deadline)
  return (
    taskDate.getDate() === today.getDate() &&
    taskDate.getMonth() === today.getMonth() &&
    taskDate.getFullYear() === today.getFullYear()
  )
}

export const isUpcoming = (deadline: string): boolean => {
  const days = differenceInDays(parseISO(deadline), new Date())
  return days >= 0 && days <= 7
}

export const isDueSoon = (deadline: string): boolean => {
  const days = differenceInDays(parseISO(deadline), new Date())
  return days >= 0 && days <= 3
}

export const formatDate = (dateString: string): string => {
  const date = parseISO(dateString)
  return date.toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  })
}

export const getDeadlineStatus = (deadline: string, status: Task["status"]) => {
  if (status === "Selesai") return null
  if (isOverdue(deadline)) return "overdue"
  if (isDueSoon(deadline)) return "soon"
  return null
}
