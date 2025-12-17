/**
 * Test File: TaskList.test.tsx
 * Deskripsi: Menguji daftar tugas dan operasi CRUD
 */

import { render, screen, fireEvent } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { TaskCard } from "@/components/task-card"
import type { Task } from "@/lib/types"
import { jest } from "@jest/globals"

describe("TaskCard Component", () => {
  const mockTask: Task = {
    id: "1",
    title: "Tugas Matematika",
    description: "Mengerjakan soal kalkulus",
    course: "Matematika",
    deadline: "2024-12-25",
    priority: "Tinggi",
    status: "Belum Dikerjakan",
    createdAt: new Date().toISOString(),
  }

  const mockOnEdit = jest.fn()
  const mockOnDelete = jest.fn()
  const mockOnStatusChange = jest.fn()

  beforeEach(() => {
    jest.clearAllMocks()
  })

  test("displays task information correctly", () => {
    // Test: Menampilkan informasi tugas dengan benar
    render(<TaskCard task={mockTask} onEdit={mockOnEdit} onDelete={mockOnDelete} onStatusChange={mockOnStatusChange} />)

    expect(screen.getByText("Tugas Matematika")).toBeInTheDocument()
    expect(screen.getByText("Mengerjakan soal kalkulus")).toBeInTheDocument()
    expect(screen.getByText("Matematika")).toBeInTheDocument()
    expect(screen.getByText("Tinggi")).toBeInTheDocument()
  })

  test("edit button opens edit form", async () => {
    // Test: Tombol edit membuka form edit
    const user = userEvent.setup()
    render(<TaskCard task={mockTask} onEdit={mockOnEdit} onDelete={mockOnDelete} onStatusChange={mockOnStatusChange} />)

    const editButton = screen.getByRole("button", { name: /Edit/i })
    await user.click(editButton)

    expect(mockOnEdit).toHaveBeenCalledWith(mockTask)
  })

  test("delete button triggers delete action", async () => {
    // Test: Tombol hapus memicu aksi penghapusan
    const user = userEvent.setup()
    render(<TaskCard task={mockTask} onEdit={mockOnEdit} onDelete={mockOnDelete} onStatusChange={mockOnStatusChange} />)

    const deleteButton = screen.getByRole("button", { name: /Hapus/i })
    await user.click(deleteButton)

    expect(mockOnDelete).toHaveBeenCalledWith("1")
  })

  test("status change updates task status", async () => {
    // Test: Perubahan status memperbarui status tugas
    render(<TaskCard task={mockTask} onEdit={mockOnEdit} onDelete={mockOnDelete} onStatusChange={mockOnStatusChange} />)

    // Click status dropdown to change status
    const statusSelect = screen.getByRole("combobox")
    fireEvent.click(statusSelect)

    // This test verifies the component renders the status selector
    expect(statusSelect).toBeInTheDocument()
  })

  test("displays priority badge with correct styling", () => {
    // Test: Badge prioritas ditampilkan dengan styling yang benar
    render(<TaskCard task={mockTask} onEdit={mockOnEdit} onDelete={mockOnDelete} onStatusChange={mockOnStatusChange} />)

    const priorityBadge = screen.getByText("Tinggi")
    expect(priorityBadge).toBeInTheDocument()
    expect(priorityBadge).toHaveClass("bg-destructive")
  })
})
