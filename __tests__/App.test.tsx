/**
 * Test File: App.test.tsx
 * Deskripsi: Menguji komponen utama aplikasi Task Manager
 */

import { render, screen, waitFor } from "@testing-library/react"
import TaskManager from "@/app/page"
import jest from "jest" // Declare the jest variable

// Mock storage functions
jest.mock("@/lib/storage", () => ({
  loadTasks: jest.fn(() => []),
  saveTasks: jest.fn(),
  getSampleTasks: jest.fn(() => [
    {
      id: "1",
      title: "Test Task",
      description: "Test Description",
      course: "Test Course",
      deadline: "2024-12-25",
      priority: "Tinggi",
      status: "Belum Dikerjakan",
      createdAt: new Date().toISOString(),
    },
  ]),
}))

describe("TaskManager App", () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  test("renders without crashing", () => {
    // Test: Aplikasi dapat di-render tanpa error
    render(<TaskManager />)
    expect(screen.getByText("Students Task Manager")).toBeInTheDocument()
  })

  test("loads and displays sample data on first visit", async () => {
    // Test: Sample data dimuat saat pertama kali membuka aplikasi
    render(<TaskManager />)

    await waitFor(() => {
      expect(screen.getByText("Test Task")).toBeInTheDocument()
    })
  })

  test("displays dashboard correctly", () => {
    // Test: Dashboard ditampilkan dengan benar
    render(<TaskManager />)

    expect(screen.getByText("Dasbor")).toBeInTheDocument()
    expect(screen.getByText("Total Tugas")).toBeInTheDocument()
    expect(screen.getByText("Belum Dikerjakan")).toBeInTheDocument()
    expect(screen.getByText("Sedang Dikerjakan")).toBeInTheDocument()
    expect(screen.getByText("Selesai")).toBeInTheDocument()
  })

  test("navigation works between tabs", async () => {
    // Test: Navigasi antara tab Dashboard dan Semua Tugas berfungsi
    const { getByRole } = render(<TaskManager />)

    const tasksTab = getByRole("tab", { name: /Semua Tugas/i })
    tasksTab.click()

    await waitFor(() => {
      expect(screen.getByPlaceholderText("Cari tugas atau mata kuliah...")).toBeInTheDocument()
    })
  })

  test('displays "Tambah Tugas Baru" button', () => {
    // Test: Tombol "Tambah Tugas Baru" ditampilkan
    render(<TaskManager />)

    const addButton = screen.getByRole("button", { name: /Tambah Tugas Baru/i })
    expect(addButton).toBeInTheDocument()
  })
})
