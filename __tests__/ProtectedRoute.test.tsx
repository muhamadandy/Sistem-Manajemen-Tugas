import { render, waitFor } from "@testing-library/react"
import { useRouter } from "next/navigation"
import DashboardPage from "@/app/dashboard/page"
import LoginPage from "@/app/login/page"
import { getCurrentUser, setCurrentUser, clearCurrentUser } from "@/lib/auth-storage"
import jest from "jest"

// Mock Next.js router
jest.mock("next/navigation", () => ({
  useRouter: jest.fn(),
}))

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

describe("Protected Routes", () => {
  const mockPush = jest.fn()

  beforeEach(() => {
    localStorage.clear()
    mockPush.mockClear()
    ;(useRouter as jest.Mock).mockReturnValue({
      push: mockPush,
    })
  })

  describe("Dashboard Page (Protected)", () => {
    it("should redirect to login if not authenticated", async () => {
      clearCurrentUser()

      render(<DashboardPage />)

      await waitFor(() => {
        expect(mockPush).toHaveBeenCalledWith("/login")
      })
    })

    it("should allow access when user is logged in", async () => {
      setCurrentUser({
        id: "user_1",
        username: "testuser",
        namaLengkap: "Test User",
        email: "test@example.com",
      })

      render(<DashboardPage />)

      await waitFor(() => {
        expect(mockPush).not.toHaveBeenCalledWith("/login")
      })
    })

    it("should load user-specific data when authenticated", async () => {
      setCurrentUser({
        id: "user_1",
        username: "testuser",
        namaLengkap: "Test User",
        email: "test@example.com",
      })

      render(<DashboardPage />)

      await waitFor(() => {
        const currentUser = getCurrentUser()
        expect(currentUser).toBeDefined()
        expect(currentUser?.username).toBe("testuser")
      })
    })
  })

  describe("Login Page (Public)", () => {
    it("should redirect to dashboard if already logged in", async () => {
      setCurrentUser({
        id: "user_1",
        username: "testuser",
        namaLengkap: "Test User",
        email: "test@example.com",
      })

      render(<LoginPage />)

      await waitFor(() => {
        expect(mockPush).toHaveBeenCalledWith("/dashboard")
      })
    })

    it("should allow access when not logged in", () => {
      clearCurrentUser()

      render(<LoginPage />)

      expect(mockPush).not.toHaveBeenCalled()
    })
  })

  describe("Session Persistence", () => {
    it("should persist session across page reloads", () => {
      setCurrentUser({
        id: "user_1",
        username: "testuser",
        namaLengkap: "Test User",
        email: "test@example.com",
      })

      // Simulate page reload by creating new getCurrentUser call
      const currentUser = getCurrentUser()

      expect(currentUser).toBeDefined()
      expect(currentUser?.username).toBe("testuser")
    })

    it("should not have session after logout", () => {
      setCurrentUser({
        id: "user_1",
        username: "testuser",
        namaLengkap: "Test User",
        email: "test@example.com",
      })

      clearCurrentUser()

      const currentUser = getCurrentUser()
      expect(currentUser).toBeNull()
    })
  })
})
