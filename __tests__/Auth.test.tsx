import { registerUser, loginUser, getCurrentUser, logoutUser, loadUsers } from "@/lib/auth-storage"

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

describe("Authentication System", () => {
  beforeEach(() => {
    localStorage.clear()
  })

  describe("User Registration", () => {
    it("should register a new user with valid data", () => {
      const result = registerUser("Test User", "test@example.com", "testuser", "password123", "123456", "TI")

      expect(result.success).toBe(true)
      expect(result.user).toBeDefined()
      expect(result.user?.namaLengkap).toBe("Test User")
      expect(result.user?.email).toBe("test@example.com")
      expect(result.user?.username).toBe("testuser")
    })

    it("should fail registration with existing username", () => {
      registerUser("User One", "user1@example.com", "testuser", "password123")
      const result = registerUser("User Two", "user2@example.com", "testuser", "password456")

      expect(result.success).toBe(false)
      expect(result.error).toBe("Username sudah digunakan")
    })

    it("should fail registration with existing email", () => {
      registerUser("User One", "test@example.com", "testuser1", "password123")
      const result = registerUser("User Two", "test@example.com", "testuser2", "password456")

      expect(result.success).toBe(false)
      expect(result.error).toBe("Email sudah terdaftar")
    })

    it("should store user data in localStorage", () => {
      registerUser("Test User", "test@example.com", "testuser", "password123")
      const users = loadUsers()

      expect(users).toHaveLength(1)
      expect(users[0].username).toBe("testuser")
    })

    it("should store optional fields (NIM and Jurusan)", () => {
      const result = registerUser(
        "Test User",
        "test@example.com",
        "testuser",
        "password123",
        "210101234",
        "Teknik Informatika",
      )

      expect(result.user?.nim).toBe("210101234")
      expect(result.user?.jurusan).toBe("Teknik Informatika")
    })
  })

  describe("User Login", () => {
    beforeEach(() => {
      registerUser("Test User", "test@example.com", "testuser", "password123")
    })

    it("should login with correct username and password", () => {
      const result = loginUser("testuser", "password123")

      expect(result.success).toBe(true)
      expect(result.user).toBeDefined()
      expect(result.user?.username).toBe("testuser")
    })

    it("should login with correct email and password", () => {
      const result = loginUser("test@example.com", "password123")

      expect(result.success).toBe(true)
      expect(result.user).toBeDefined()
      expect(result.user?.email).toBe("test@example.com")
    })

    it("should fail login with wrong password", () => {
      const result = loginUser("testuser", "wrongpassword")

      expect(result.success).toBe(false)
      expect(result.error).toBe("Email atau password salah!")
    })

    it("should fail login with non-existent user", () => {
      const result = loginUser("nonexistent", "password123")

      expect(result.success).toBe(false)
      expect(result.error).toBe("Email atau password salah!")
    })

    it("should set current user session after successful login", () => {
      loginUser("testuser", "password123")
      const currentUser = getCurrentUser()

      expect(currentUser).toBeDefined()
      expect(currentUser?.username).toBe("testuser")
    })

    it("should update last login timestamp", () => {
      loginUser("testuser", "password123")
      const users = loadUsers()
      const user = users.find((u) => u.username === "testuser")

      expect(user?.lastLogin).toBeDefined()
    })
  })

  describe("User Session", () => {
    beforeEach(() => {
      registerUser("Test User", "test@example.com", "testuser", "password123")
      loginUser("testuser", "password123")
    })

    it("should maintain user session after page refresh", () => {
      const currentUser = getCurrentUser()

      expect(currentUser).toBeDefined()
      expect(currentUser?.username).toBe("testuser")
    })

    it("should clear session on logout", () => {
      logoutUser()
      const currentUser = getCurrentUser()

      expect(currentUser).toBeNull()
    })
  })

  describe("Password Security", () => {
    it("should not store plain text passwords", () => {
      registerUser("Test User", "test@example.com", "testuser", "password123")
      const users = loadUsers()
      const user = users[0]

      expect(user.password).not.toBe("password123")
      expect(user.password).toBeDefined()
    })

    it("should encode passwords consistently", () => {
      registerUser("User 1", "user1@example.com", "user1", "password123")
      registerUser("User 2", "user2@example.com", "user2", "password123")
      const users = loadUsers()

      expect(users[0].password).toBe(users[1].password)
    })
  })
})
