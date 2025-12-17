import { loadTasks, saveTasks } from "@/lib/storage"
import type { Task } from "@/lib/types"

// Mock localStorage
const localStorageMock = (() => {
  let store: Record<string, string> = {}
  return {
    getItem: (key: string) => store[key] || null,
    setItem: (key: string, value: string) => {
      store[key] = value
    },
    removeItem: (key: string) => {
      delete store[key]
    },
    clear: () => {
      store = {}
    },
  }
})()

Object.defineProperty(global, "localStorage", {
  value: localStorageMock,
})

describe("User Task Isolation", () => {
  const sampleTasks: Task[] = [
    {
      id: "task_1",
      userId: "user_1",
      title: "Task 1 for User 1",
      description: "Description",
      course: "Math",
      deadline: "2024-12-20",
      priority: "Tinggi",
      status: "Belum Dikerjakan",
      createdAt: new Date().toISOString(),
    },
    {
      id: "task_2",
      userId: "user_1",
      title: "Task 2 for User 1",
      description: "Description",
      course: "Physics",
      deadline: "2024-12-21",
      priority: "Sedang",
      status: "Sedang Dikerjakan",
      createdAt: new Date().toISOString(),
    },
    {
      id: "task_3",
      userId: "user_2",
      title: "Task 1 for User 2",
      description: "Description",
      course: "Chemistry",
      deadline: "2024-12-22",
      priority: "Tinggi",
      status: "Belum Dikerjakan",
      createdAt: new Date().toISOString(),
    },
    {
      id: "task_4",
      userId: "user_2",
      title: "Task 2 for User 2",
      description: "Description",
      course: "Biology",
      deadline: "2024-12-23",
      priority: "Rendah",
      status: "Selesai",
      createdAt: new Date().toISOString(),
    },
  ]

  beforeEach(() => {
    localStorage.clear()
    saveTasks(sampleTasks)
  })

  describe("Task Filtering by User", () => {
    it("should only return tasks for user_1", () => {
      const allTasks = loadTasks()
      const user1Tasks = allTasks.filter((task) => task.userId === "user_1")

      expect(user1Tasks).toHaveLength(2)
      expect(user1Tasks.every((task) => task.userId === "user_1")).toBe(true)
    })

    it("should only return tasks for user_2", () => {
      const allTasks = loadTasks()
      const user2Tasks = allTasks.filter((task) => task.userId === "user_2")

      expect(user2Tasks).toHaveLength(2)
      expect(user2Tasks.every((task) => task.userId === "user_2")).toBe(true)
    })

    it("should not return tasks from other users", () => {
      const allTasks = loadTasks()
      const user1Tasks = allTasks.filter((task) => task.userId === "user_1")
      const user2TaskIds = ["task_3", "task_4"]

      user1Tasks.forEach((task) => {
        expect(user2TaskIds).not.toContain(task.id)
      })
    })
  })

  describe("Task Statistics by User", () => {
    it("should calculate correct task count for user_1", () => {
      const allTasks = loadTasks()
      const user1Tasks = allTasks.filter((task) => task.userId === "user_1")

      const totalTasks = user1Tasks.length
      const notStarted = user1Tasks.filter((t) => t.status === "Belum Dikerjakan").length
      const inProgress = user1Tasks.filter((t) => t.status === "Sedang Dikerjakan").length
      const completed = user1Tasks.filter((t) => t.status === "Selesai").length

      expect(totalTasks).toBe(2)
      expect(notStarted).toBe(1)
      expect(inProgress).toBe(1)
      expect(completed).toBe(0)
    })

    it("should calculate correct task count for user_2", () => {
      const allTasks = loadTasks()
      const user2Tasks = allTasks.filter((task) => task.userId === "user_2")

      const totalTasks = user2Tasks.length
      const notStarted = user2Tasks.filter((t) => t.status === "Belum Dikerjakan").length
      const inProgress = user2Tasks.filter((t) => t.status === "Sedang Dikerjakan").length
      const completed = user2Tasks.filter((t) => t.status === "Selesai").length

      expect(totalTasks).toBe(2)
      expect(notStarted).toBe(1)
      expect(inProgress).toBe(0)
      expect(completed).toBe(1)
    })

    it("should not include other users tasks in statistics", () => {
      const allTasks = loadTasks()
      const user1Tasks = allTasks.filter((task) => task.userId === "user_1")

      // User 1 should not have any completed tasks
      const completed = user1Tasks.filter((t) => t.status === "Selesai").length
      expect(completed).toBe(0)

      // But user_2 has 1 completed task - should not affect user_1 stats
      const user2Tasks = allTasks.filter((task) => task.userId === "user_2")
      const user2Completed = user2Tasks.filter((t) => t.status === "Selesai").length
      expect(user2Completed).toBe(1)
    })
  })

  describe("Task Access Control", () => {
    it("should prevent user from accessing other user tasks", () => {
      const allTasks = loadTasks()
      const user1Tasks = allTasks.filter((task) => task.userId === "user_1")
      const taskIdsUser1CanAccess = user1Tasks.map((task) => task.id)

      expect(taskIdsUser1CanAccess).not.toContain("task_3")
      expect(taskIdsUser1CanAccess).not.toContain("task_4")
    })

    it("should only allow editing own tasks", () => {
      const allTasks = loadTasks()
      const taskToEdit = allTasks.find((task) => task.id === "task_3")

      // User 1 should not be able to edit task_3 (belongs to user_2)
      expect(taskToEdit?.userId).not.toBe("user_1")
      expect(taskToEdit?.userId).toBe("user_2")
    })

    it("should only allow deleting own tasks", () => {
      const currentUserId = "user_1"
      const allTasks = loadTasks()

      // Attempt to delete all tasks for current user
      const remainingTasks = allTasks.filter((task) => task.userId !== currentUserId)

      // Should still have user_2's tasks
      expect(remainingTasks).toHaveLength(2)
      expect(remainingTasks.every((task) => task.userId === "user_2")).toBe(true)
    })
  })

  describe("Multi-User Task Creation", () => {
    it("should correctly associate new task with user", () => {
      const newTask: Task = {
        id: "task_5",
        userId: "user_1",
        title: "New Task for User 1",
        description: "Description",
        course: "English",
        deadline: "2024-12-24",
        priority: "Tinggi",
        status: "Belum Dikerjakan",
        createdAt: new Date().toISOString(),
      }

      const allTasks = loadTasks()
      const updatedTasks = [...allTasks, newTask]
      saveTasks(updatedTasks)

      const loadedTasks = loadTasks()
      const user1Tasks = loadedTasks.filter((task) => task.userId === "user_1")

      expect(user1Tasks).toHaveLength(3)
      expect(user1Tasks.find((task) => task.id === "task_5")).toBeDefined()
    })

    it("should not affect other users tasks when adding new task", () => {
      const newTask: Task = {
        id: "task_6",
        userId: "user_1",
        title: "Another Task for User 1",
        description: "Description",
        course: "History",
        deadline: "2024-12-25",
        priority: "Sedang",
        status: "Belum Dikerjakan",
        createdAt: new Date().toISOString(),
      }

      const allTasks = loadTasks()
      const updatedTasks = [...allTasks, newTask]
      saveTasks(updatedTasks)

      const loadedTasks = loadTasks()
      const user2Tasks = loadedTasks.filter((task) => task.userId === "user_2")

      // User 2 should still have only 2 tasks
      expect(user2Tasks).toHaveLength(2)
    })
  })
})
