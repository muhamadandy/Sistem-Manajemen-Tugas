/**
 * Test File: Dashboard.test.tsx
 * Deskripsi: Menguji statistik dan dashboard
 */

import { render, screen } from "@testing-library/react"
import { DashboardStats } from "@/components/dashboard-stats"
import { UpcomingTasks } from "@/components/upcoming-tasks"
import type { Task } from "@/lib/types"

describe("Dashboard Statistics", () => {
  const mockTasks: Task[] = [
    {
      id: "1",
      title: "Task 1",
      description: "Desc 1",
      course: "Course A",
      deadline: "2024-12-20",
      priority: "Tinggi",
      status: "Belum Dikerjakan",
      createdAt: new Date().toISOString(),
    },
    {
      id: "2",
      title: "Task 2",
      description: "Desc 2",
      course: "Course B",
      deadline: "2024-12-25",
      priority: "Sedang",
      status: "Sedang Dikerjakan",
      createdAt: new Date().toISOString(),
    },
    {
      id: "3",
      title: "Task 3",
      description: "Desc 3",
      course: "Course C",
      deadline: "2024-12-15",
      priority: "Rendah",
      status: "Selesai",
      createdAt: new Date().toISOString(),
    },
  ]

  test("displays correct total task count", () => {
    // Test: Menampilkan jumlah total tugas dengan benar
    render(<DashboardStats tasks={mockTasks} />)

    expect(screen.getByText("Total Tugas")).toBeInTheDocument()
    expect(screen.getByText("3")).toBeInTheDocument()
  })

  test("shows count for each status", () => {
    // Test: Menampilkan jumlah untuk setiap status
    render(<DashboardStats tasks={mockTasks} />)

    expect(screen.getByText("Belum Dikerjakan")).toBeInTheDocument()
    expect(screen.getByText("Sedang Dikerjakan")).toBeInTheDocument()
    expect(screen.getByText("Selesai")).toBeInTheDocument()
  })

  test("displays upcoming tasks section", () => {
    // Test: Menampilkan seksi tugas mendatang
    render(<DashboardStats tasks={mockTasks} />)

    expect(screen.getByText("Tugas Mendatang")).toBeInTheDocument()
  })

  test("shows empty state when no upcoming tasks", () => {
    // Test: Menampilkan state kosong ketika tidak ada tugas mendatang
    render(<UpcomingTasks tasks={[]} />)

    expect(screen.getByText("Tidak ada tugas mendatang")).toBeInTheDocument()
  })

  test("displays upcoming tasks correctly", () => {
    // Test: Menampilkan tugas mendatang dengan benar
    const upcomingTasks: Task[] = [
      {
        id: "1",
        title: "Upcoming Task",
        description: "Due soon",
        course: "Test Course",
        deadline: "2024-12-18",
        priority: "Tinggi",
        status: "Belum Dikerjakan",
        createdAt: new Date().toISOString(),
      },
    ]

    render(<UpcomingTasks tasks={upcomingTasks} />)

    expect(screen.getByText("Tugas Mendatang (7 Hari)")).toBeInTheDocument()
    expect(screen.getByText("Upcoming Task")).toBeInTheDocument()
  })
})
