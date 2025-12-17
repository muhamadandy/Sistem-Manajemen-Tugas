/**
 * Test File: LocalStorage.test.tsx
 * Deskripsi: Menguji persistensi data dengan localStorage
 */

import { loadTasks, saveTasks, getSampleTasks } from "@/lib/storage"
import type { Task } from "@/lib/types"
import jest from "jest" // Import jest to declare the variable

describe("LocalStorage Persistence", () => {
  const mockTask: Task = {
    id: "1",
    title: "Test Task",
    description: "Test Description",
    course: "Test Course",
    deadline: "2024-12-25",
    priority: "Tinggi",
    status: "Belum Dikerjakan",
    createdAt: new Date().toISOString(),
  }

  beforeEach(() => {
    // Clear all mocks before each test
    localStorage.clear()
    jest.clearAllMocks()
  })

  test("saves tasks to localStorage", () => {
    // Test: Menyimpan tugas ke localStorage
    const tasks = [mockTask]
    saveTasks(tasks)

    expect(localStorage.setItem).toHaveBeenCalledWith("student-tasks", JSON.stringify(tasks))
  })

  test("loads tasks from localStorage", () => {
    // Test: Memuat tugas dari localStorage
    const tasks = [mockTask]
    localStorage.getItem.mockReturnValue(JSON.stringify(tasks))

    const loadedTasks = loadTasks()

    expect(localStorage.getItem).toHaveBeenCalledWith("student-tasks")
    expect(loadedTasks).toEqual(tasks)
  })

  test("returns empty array when localStorage is empty", () => {
    // Test: Mengembalikan array kosong ketika localStorage kosong
    localStorage.getItem.mockReturnValue(null)

    const loadedTasks = loadTasks()

    expect(loadedTasks).toEqual([])
  })

  test("provides sample tasks", () => {
    // Test: Menyediakan sample tasks
    const sampleTasks = getSampleTasks()

    expect(sampleTasks).toHaveLength(5)
    expect(sampleTasks[0]).toHaveProperty("title", "Tugas Matematika Diskrit")
    expect(sampleTasks[0]).toHaveProperty("course", "Matematika Diskrit")
  })

  test("handles localStorage errors gracefully", () => {
    // Test: Menangani error localStorage dengan baik
    localStorage.getItem.mockImplementation(() => {
      throw new Error("Storage error")
    })

    const loadedTasks = loadTasks()

    // Should return empty array on error
    expect(loadedTasks).toEqual([])
  })

  test("persists data structure correctly", () => {
    // Test: Menyimpan struktur data dengan benar
    const tasks = [mockTask]
    saveTasks(tasks)

    const savedData = (localStorage.setItem as jest.Mock).mock.calls[0][1]
    const parsedData = JSON.parse(savedData)

    expect(parsedData[0]).toHaveProperty("id")
    expect(parsedData[0]).toHaveProperty("title")
    expect(parsedData[0]).toHaveProperty("deadline")
    expect(parsedData[0]).toHaveProperty("priority")
    expect(parsedData[0]).toHaveProperty("status")
  })
})
