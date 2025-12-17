# Student Task Manager

Aplikasi manajemen tugas untuk mahasiswa yang dibangun dengan Next.js, React, dan TypeScript dengan sistem autentikasi lengkap.

## Fitur Utama

### Autentikasi & User Management
- 🔐 **Login & Register**: Sistem autentikasi lengkap
- 👤 **User Profile**: Kelola profil dan informasi pribadi
- 🔒 **Protected Routes**: Akses terkontrol berdasarkan autentikasi
- 🔑 **Password Management**: Ubah password dengan validasi
- 🎭 **Multi-User Support**: Isolasi data antar pengguna
- 📊 **User-Specific Dashboard**: Data dan statistik personal

### Task Management
- ✅ **CRUD Tugas**: Tambah, edit, hapus tugas
- 📊 **Dashboard**: Statistik dan overview tugas personal
- 🔍 **Filter & Pencarian**: Cari dan filter tugas berdasarkan status, prioritas, mata kuliah
- ⏰ **Deadline Management**: Notifikasi tugas terlambat dan segera
- 💾 **LocalStorage**: Data tersimpan otomatis di browser
- 🔐 **Task Isolation**: Setiap user hanya melihat tugas mereka sendiri

### UI/UX
- 🎨 **Modern UI**: Desain clean dengan Tailwind CSS
- 🌙 **Dark Mode**: Mendukung mode gelap
- 📱 **Responsive**: Mobile-friendly design
- 🎯 **User Avatar**: Avatar dengan inisial nama user
- 👋 **Personalized Greeting**: Sapaan personal di dashboard

## Teknologi

- **Next.js 15** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS v4** - Styling
- **Shadcn/ui** - Component library
- **date-fns** - Date utilities
- **Jest & React Testing Library** - Testing

## Instalasi

```bash
# Clone repository
git clone <repository-url>

# Install dependencies
npm install

# Run development server
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser Anda.

## Demo Accounts

Aplikasi sudah dilengkapi dengan 3 akun demo untuk testing:

1. **Ahmad Rizki**
   - Username: `ahmad`
   - Password: `123456`
   - Jurusan: Teknik Informatika
   - Has 3 tasks

2. **Siti Nurhaliza**
   - Username: `siti`
   - Password: `123456`
   - Jurusan: Sistem Informasi
   - Has 2 tasks

3. **Budi Santoso**
   - Username: `budi`
   - Password: `123456`
   - Jurusan: Teknik Komputer
   - Has 4 tasks

## Testing

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Generate coverage report
npm run test:coverage

# Run tests with verbose output
npm run test:verbose
```

### Test Coverage

Aplikasi ini memiliki comprehensive test suite yang mencakup:

#### Authentication Tests
- **Auth.test.tsx**: Test sistem autentikasi
  - User registration dengan validasi
  - Login dengan username/email
  - Session management
  - Password encoding
  
- **ProtectedRoute.test.tsx**: Test akses routes
  - Redirect ke login jika belum autentikasi
  - Akses dashboard setelah login
  - Session persistence
  
- **UserTaskIsolation.test.tsx**: Test isolasi data user
  - Filtering tugas per user
  - Statistik user-specific
  - Access control

#### Task Management Tests
- **App.test.tsx**: Test komponen utama aplikasi
- **TaskForm.test.tsx**: Test form tambah/edit tugas
- **TaskList.test.tsx**: Test daftar dan operasi CRUD
- **StatusManagement.test.tsx**: Test perubahan status
- **FilterSearch.test.tsx**: Test filter dan pencarian
- **Dashboard.test.tsx**: Test statistik dashboard
- **LocalStorage.test.tsx**: Test persistensi data

**Total: 50+ test cases** mencakup autentikasi dan task management!

## Struktur Folder

```
├── app/
│   ├── layout.tsx
│   ├── page.tsx              # Root redirect
│   ├── login/
│   │   └── page.tsx          # Login page
│   ├── register/
│   │   └── page.tsx          # Register page
│   ├── dashboard/
│   │   └── page.tsx          # Dashboard (protected)
│   └── globals.css
├── components/
│   ├── ui/                   # Shadcn UI components
│   ├── task-card.tsx
│   ├── task-form.tsx
│   ├── task-filters.tsx
│   ├── dashboard-stats.tsx
│   ├── upcoming-tasks.tsx
│   └── user-profile.tsx      # User profile component
├── lib/
│   ├── types.ts              # TypeScript types
│   ├── storage.ts            # LocalStorage utilities
│   ├── auth-storage.ts       # Authentication utilities
│   └── task-utils.ts         # Task helper functions
├── __tests__/                # Test files
│   ├── Auth.test.tsx         # NEW: Auth tests
│   ├── ProtectedRoute.test.tsx # NEW: Route protection tests
│   ├── UserTaskIsolation.test.tsx # NEW: User isolation tests
│   ├── App.test.tsx
│   ├── TaskForm.test.tsx
│   ├── TaskList.test.tsx
│   ├── StatusManagement.test.tsx
│   ├── FilterSearch.test.tsx
│   ├── Dashboard.test.tsx
│   └── LocalStorage.test.tsx
├── jest.config.js
├── jest.setup.js
└── package.json
```

## Cara Penggunaan

### 1. Login / Register
- Buka aplikasi, Anda akan diarahkan ke halaman login
- Gunakan salah satu demo account atau daftar akun baru
- Setelah login, Anda akan diarahkan ke dashboard

### 2. Dashboard
- Lihat sapaan personal dengan nama Anda
- Monitor statistik tugas Anda (hanya tugas Anda sendiri)
- Lihat tugas dengan deadline mendatang

### 3. Kelola Tugas
- **Tambah**: Klik "Tambah Tugas Baru"
- **Edit**: Klik tombol "Edit" pada card tugas
- **Hapus**: Klik tombol "Hapus" untuk menghapus tugas
- **Ubah Status**: Gunakan dropdown status di card tugas

### 4. Profil
- Klik tab "Profil Saya" untuk melihat informasi akun
- Edit nama, NIM, atau jurusan
- Ubah password jika diperlukan
- Lihat tanggal bergabung dan login terakhir

### 5. Logout
- Klik tab "Keluar" atau tombol logout
- Konfirmasi untuk keluar dari akun

## Data Structure

### User Data
```typescript
{
  id: string
  namaLengkap: string
  nim?: string
  jurusan?: string
  email: string
  username: string
  password: string // encoded with btoa
  createdAt: string
  lastLogin?: string
}
```

### Task Data
```typescript
{
  id: string
  userId: string // links task to user
  title: string
  description: string
  course: string
  deadline: string
  priority: "Rendah" | "Sedang" | "Tinggi"
  status: "Belum Dikerjakan" | "Sedang Dikerjakan" | "Selesai"
  createdAt: string
}
```

## Security Notes

⚠️ **Demo Purpose Only**: Aplikasi ini menggunakan `btoa()` untuk encoding password sebagai demonstrasi. Untuk production, gunakan:
- bcrypt atau argon2 untuk password hashing
- JWT atau session cookies untuk autentikasi
- HTTPS untuk komunikasi aman
- Server-side validation dan sanitization

## Features Checklist

- ✅ User registration dengan validasi lengkap
- ✅ Login dengan username atau email
- ✅ Protected routes (redirect jika belum login)
- ✅ User profile management
- ✅ Password change functionality
- ✅ User-specific task isolation
- ✅ Personalized dashboard dengan greeting
- ✅ Logout dengan konfirmasi
- ✅ Session persistence
- ✅ Avatar dengan user initials
- ✅ Sample users untuk testing
- ✅ Comprehensive test suite (50+ tests)
- ✅ Mobile-responsive design

## License

MIT License
