"use client"

/**
 * Test File: TaskForm.test.tsx
 * Deskripsi: Menguji form tambah dan edit tugas
 */

import { render, screen, fireEvent, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { TaskForm } from "@/components/task-form"
import jest from "jest"

describe("TaskForm Component", () => {
  const mockOnSubmit = jest.fn()
  const mockOnCancel = jest.fn()

  beforeEach(() => {
    jest.clearAllMocks()
  })

  test("renders add task form", () => {
    // Test: Form tambah tugas dapat di-render
    render(<TaskForm onSubmit={mockOnSubmit} onCancel={mockOnCancel} />)

    expect(screen.getByText("Tambah Tugas Baru")).toBeInTheDocument()
    expect(screen.getByLabelText(/Judul Tugas/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/Mata Kuliah/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/Deadline/i)).toBeInTheDocument()
  })

  test("validates required fields and shows Indonesian error messages", async () => {
    // Test: Validasi field required dan menampilkan pesan error dalam Bahasa Indonesia
    render(<TaskForm onSubmit={mockOnSubmit} onCancel={mockOnCancel} />)

    const submitButton = screen.getByRole("button", { name: /Tambah Tugas/i })
    fireEvent.click(submitButton)

    await waitFor(() => {
      expect(screen.getByText("Judul tugas harus diisi")).toBeInTheDocument()
      expect(screen.getByText("Mata kuliah harus diisi")).toBeInTheDocument()
      expect(screen.getByText("Deadline harus diisi")).toBeInTheDocument()
    })

    expect(mockOnSubmit).not.toHaveBeenCalled()
  })

  test("successfully adds new task with valid data", async () => {
    // Test: Berhasil menambahkan tugas baru dengan data yang valid
    const user = userEvent.setup()
    render(<TaskForm onSubmit={mockOnSubmit} onCancel={mockOnCancel} />)

    await user.type(screen.getByLabelText(/Judul Tugas/i), "Tugas Testing")
    await user.type(screen.getByLabelText(/Deskripsi/i), "Deskripsi testing")
    await user.type(screen.getByLabelText(/Mata Kuliah/i), "Software Testing")
    await user.type(screen.getByLabelText(/Deadline/i), "2024-12-31")

    const submitButton = screen.getByRole("button", { name: /Tambah Tugas/i })
    await user.click(submitButton)

    await waitFor(() => {
      expect(mockOnSubmit).toHaveBeenCalledWith(
        expect.objectContaining({
          title: "Tugas Testing",
          description: "Deskripsi testing",
          course: "Software Testing",
          deadline: "2024-12-31",
        }),
      )
    })
  })

  test("successfully edits existing task", async () => {
    // Test: Berhasil mengedit tugas yang sudah ada
    const existingTask = {
      id: "1",
      title: "Old Title",
      description: "Old Description",
      course: "Old Course",
      deadline: "2024-12-20",
      priority: "Sedang" as const,
      status: "Belum Dikerjakan" as const,
      createdAt: new Date().toISOString(),
    }

    const user = userEvent.setup()
    render(<TaskForm task={existingTask} onSubmit={mockOnSubmit} onCancel={mockOnCancel} />)

    expect(screen.getByText("Edit Tugas")).toBeInTheDocument()
    expect(screen.getByDisplayValue("Old Title")).toBeInTheDocument()

    const titleInput = screen.getByLabelText(/Judul Tugas/i)
    await user.clear(titleInput)
    await user.type(titleInput, "New Title")

    const submitButton = screen.getByRole("button", { name: /Simpan Perubahan/i })
    await user.click(submitButton)

    await waitFor(() => {
      expect(mockOnSubmit).toHaveBeenCalledWith(
        expect.objectContaining({
          title: "New Title",
        }),
      )
    })
  })

  test("cancel button calls onCancel", async () => {
    // Test: Tombol batal memanggil fungsi onCancel
    const user = userEvent.setup()
    render(<TaskForm onSubmit={mockOnSubmit} onCancel={mockOnCancel} />)

    const cancelButton = screen.getByRole("button", { name: /Batal/i })
    await user.click(cancelButton)

    expect(mockOnCancel).toHaveBeenCalled()
  })
})
