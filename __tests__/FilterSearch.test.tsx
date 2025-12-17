/**
 * Test File: FilterSearch.test.tsx
 * Deskripsi: Menguji fitur filter dan pencarian tugas
 */

import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { TaskFilters } from "@/components/task-filters"
import { jest } from "@jest/globals"

describe("Task Filters and Search", () => {
  const mockProps = {
    searchQuery: "",
    onSearchChange: jest.fn(),
    statusFilter: "all" as const,
    onStatusFilterChange: jest.fn(),
    priorityFilter: "all" as const,
    onPriorityFilterChange: jest.fn(),
    courseFilter: "all",
    onCourseFilterChange: jest.fn(),
    sortBy: "deadline" as const,
    onSortByChange: jest.fn(),
    courses: ["Matematika", "Pemrograman Web", "Basis Data"],
    onClearFilters: jest.fn(),
  }

  beforeEach(() => {
    jest.clearAllMocks()
  })

  test("renders search input with placeholder", () => {
    // Test: Input pencarian ditampilkan dengan placeholder
    render(<TaskFilters {...mockProps} />)

    const searchInput = screen.getByPlaceholderText("Cari tugas atau mata kuliah...")
    expect(searchInput).toBeInTheDocument()
  })

  test("search input calls onChange handler", async () => {
    // Test: Input pencarian memanggil handler onChange
    const user = userEvent.setup()
    render(<TaskFilters {...mockProps} />)

    const searchInput = screen.getByPlaceholderText("Cari tugas atau mata kuliah...")
    await user.type(searchInput, "Matematika")

    expect(mockProps.onSearchChange).toHaveBeenCalled()
  })

  test("filter dropdowns are present", () => {
    // Test: Dropdown filter ditampilkan
    render(<TaskFilters {...mockProps} />)

    // Check for status filter
    expect(screen.getByRole("combobox", { name: /status/i })).toBeInTheDocument()
  })

  test("clear filters button works", async () => {
    // Test: Tombol bersihkan filter berfungsi
    const user = userEvent.setup()
    render(<TaskFilters {...mockProps} />)

    const clearButton = screen.getByRole("button", { name: /bersihkan filter/i })
    await user.click(clearButton)

    expect(mockProps.onClearFilters).toHaveBeenCalled()
  })

  test("sort options are available", () => {
    // Test: Opsi pengurutan tersedia
    render(<TaskFilters {...mockProps} />)

    // Sort dropdown should be present
    const sortDropdowns = screen.getAllByRole("combobox")
    expect(sortDropdowns.length).toBeGreaterThan(0)
  })
})
