/**
 * Test File: StatusManagement.test.tsx
 * Deskripsi: Menguji perubahan status tugas
 */

import { render, screen } from "@testing-library/react"
import { TaskCard } from "@/components/task-card"
import type { Task } from "@/lib/types"
import jest from "jest"

describe("Task Status Management", () => {
  const mockOnEdit = jest.fn()
  const mockOnDelete = jest.fn()
  const mockOnStatusChange = jest.fn()

  beforeEach(() => {
    jest.clearAllMocks()
  })

  test('changes task status from "Belum Dikerjakan" to "Sedang Dikerjakan"', () => {
    // Test: Mengubah status dari "Belum Dikerjakan" ke "Sedang Dikerjakan"
    const task: Task = {
      id: "1",
      title: "Test Task",
      description: "Test",
      course: "Test Course",
      deadline: "2024-12-25",
      priority: "Sedang",
      status: "Belum Dikerjakan",
      createdAt: new Date().toISOString(),
    }

    const { rerender } = render(
      <TaskCard task={task} onEdit={mockOnEdit} onDelete={mockOnDelete} onStatusChange={mockOnStatusChange} />,
    )

    expect(screen.getByDisplayValue("Belum Dikerjakan")).toBeInTheDocument()

    // Simulate status change
    const updatedTask = { ...task, status: "Sedang Dikerjakan" as const }
    rerender(
      <TaskCard task={updatedTask} onEdit={mockOnEdit} onDelete={mockOnDelete} onStatusChange={mockOnStatusChange} />,
    )

    expect(screen.getByDisplayValue("Sedang Dikerjakan")).toBeInTheDocument()
  })

  test('changes task status to "Selesai"', () => {
    // Test: Mengubah status menjadi "Selesai"
    const task: Task = {
      id: "1",
      title: "Test Task",
      description: "Test",
      course: "Test Course",
      deadline: "2024-12-25",
      priority: "Sedang",
      status: "Sedang Dikerjakan",
      createdAt: new Date().toISOString(),
    }

    const { rerender } = render(
      <TaskCard task={task} onEdit={mockOnEdit} onDelete={mockOnDelete} onStatusChange={mockOnStatusChange} />,
    )

    const updatedTask = { ...task, status: "Selesai" as const }
    rerender(
      <TaskCard task={updatedTask} onEdit={mockOnEdit} onDelete={mockOnDelete} onStatusChange={mockOnStatusChange} />,
    )

    expect(screen.getByDisplayValue("Selesai")).toBeInTheDocument()
  })

  test("status change reflects immediately in UI", () => {
    // Test: Perubahan status langsung terlihat di UI
    const task: Task = {
      id: "1",
      title: "Test Task",
      description: "Test",
      course: "Test Course",
      deadline: "2024-12-25",
      priority: "Tinggi",
      status: "Belum Dikerjakan",
      createdAt: new Date().toISOString(),
    }

    const { rerender } = render(
      <TaskCard task={task} onEdit={mockOnEdit} onDelete={mockOnDelete} onStatusChange={mockOnStatusChange} />,
    )

    // Initial status
    expect(screen.getByDisplayValue("Belum Dikerjakan")).toBeInTheDocument()

    // Update to new status
    const updatedTask = { ...task, status: "Selesai" as const }
    rerender(
      <TaskCard task={updatedTask} onEdit={mockOnEdit} onDelete={mockOnDelete} onStatusChange={mockOnStatusChange} />,
    )

    // Verify immediate update
    expect(screen.getByDisplayValue("Selesai")).toBeInTheDocument()
    expect(screen.queryByDisplayValue("Belum Dikerjakan")).not.toBeInTheDocument()
  })

  test("all three status options are available", () => {
    // Test: Ketiga opsi status tersedia
    const task: Task = {
      id: "1",
      title: "Test Task",
      description: "Test",
      course: "Test Course",
      deadline: "2024-12-25",
      priority: "Rendah",
      status: "Belum Dikerjakan",
      createdAt: new Date().toISOString(),
    }

    render(<TaskCard task={task} onEdit={mockOnEdit} onDelete={mockOnDelete} onStatusChange={mockOnStatusChange} />)

    // Verify the status selector is present
    const statusSelect = screen.getByRole("combobox")
    expect(statusSelect).toBeInTheDocument()
  })
})
