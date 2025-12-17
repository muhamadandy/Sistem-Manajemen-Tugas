"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { getCurrentUser, getUserById, updateUserProfile, changePassword } from "@/lib/auth-storage"
import { useToast } from "@/hooks/use-toast"
import { User, Mail, GraduationCap, Hash, Calendar, Edit, Lock } from "lucide-react"
import { format } from "date-fns"
import { id } from "date-fns/locale"

export function UserProfile() {
  const { toast } = useToast()
  const [currentUser, setCurrentUser] = useState(getCurrentUser())
  const [userDetails, setUserDetails] = useState(getUserById(currentUser?.id || ""))
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [isPasswordDialogOpen, setIsPasswordDialogOpen] = useState(false)

  // Edit form state
  const [editForm, setEditForm] = useState({
    namaLengkap: "",
    nim: "",
    jurusan: "",
  })

  // Password form state
  const [passwordForm, setPasswordForm] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  })
  const [passwordErrors, setPasswordErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    if (currentUser) {
      const details = getUserById(currentUser.id)
      setUserDetails(details)
      setEditForm({
        namaLengkap: details?.namaLengkap || "",
        nim: details?.nim || "",
        jurusan: details?.jurusan || "",
      })
    }
  }, [currentUser])

  const getUserInitials = () => {
    if (!currentUser) return "?"
    return currentUser.namaLengkap
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2)
  }

  const handleEditSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!currentUser) return

    const result = updateUserProfile(currentUser.id, editForm)

    if (result.success) {
      const updatedUser = getCurrentUser()
      setCurrentUser(updatedUser)
      setUserDetails(getUserById(currentUser.id))
      setIsEditDialogOpen(false)
      toast({
        title: "Berhasil!",
        description: "Profil berhasil diperbarui",
      })
    } else {
      toast({
        title: "Gagal",
        description: result.error,
        variant: "destructive",
      })
    }
  }

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!currentUser) return

    const errors: Record<string, string> = {}

    if (!passwordForm.oldPassword) {
      errors.oldPassword = "Password lama harus diisi"
    }

    if (!passwordForm.newPassword) {
      errors.newPassword = "Password baru harus diisi"
    } else if (passwordForm.newPassword.length < 6) {
      errors.newPassword = "Password minimal 6 karakter"
    }

    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      errors.confirmPassword = "Password tidak cocok"
    }

    if (Object.keys(errors).length > 0) {
      setPasswordErrors(errors)
      return
    }

    const result = changePassword(currentUser.id, passwordForm.oldPassword, passwordForm.newPassword)

    if (result.success) {
      setIsPasswordDialogOpen(false)
      setPasswordForm({ oldPassword: "", newPassword: "", confirmPassword: "" })
      setPasswordErrors({})
      toast({
        title: "Berhasil!",
        description: "Password berhasil diubah",
      })
    } else {
      setPasswordErrors({ submit: result.error || "Gagal mengubah password" })
    }
  }

  if (!currentUser || !userDetails) {
    return (
      <Card>
        <CardContent className="py-16 text-center">
          <p className="text-muted-foreground">Loading...</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <>
      <div className="max-w-3xl mx-auto space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Profil Saya</CardTitle>
            <CardDescription>Informasi akun Anda</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center gap-6">
              <Avatar className="h-24 w-24">
                <AvatarFallback className="bg-primary text-primary-foreground text-2xl">
                  {getUserInitials()}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <h2 className="text-2xl font-bold">{userDetails.namaLengkap}</h2>
                <p className="text-muted-foreground">@{userDetails.username}</p>
              </div>
              <Button onClick={() => setIsEditDialogOpen(true)} variant="outline">
                <Edit className="h-4 w-4 mr-2" />
                Edit Profil
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t">
              <div className="flex items-start gap-3">
                <div className="mt-1">
                  <User className="h-5 w-5 text-muted-foreground" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Nama Lengkap</p>
                  <p className="font-medium">{userDetails.namaLengkap}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="mt-1">
                  <Mail className="h-5 w-5 text-muted-foreground" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Email</p>
                  <p className="font-medium">{userDetails.email}</p>
                </div>
              </div>

              {userDetails.nim && (
                <div className="flex items-start gap-3">
                  <div className="mt-1">
                    <Hash className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">NIM</p>
                    <p className="font-medium">{userDetails.nim}</p>
                  </div>
                </div>
              )}

              {userDetails.jurusan && (
                <div className="flex items-start gap-3">
                  <div className="mt-1">
                    <GraduationCap className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Jurusan</p>
                    <p className="font-medium">{userDetails.jurusan}</p>
                  </div>
                </div>
              )}

              <div className="flex items-start gap-3">
                <div className="mt-1">
                  <Calendar className="h-5 w-5 text-muted-foreground" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Bergabung Sejak</p>
                  <p className="font-medium">
                    {format(new Date(userDetails.createdAt), "d MMMM yyyy", { locale: id })}
                  </p>
                </div>
              </div>

              {userDetails.lastLogin && (
                <div className="flex items-start gap-3">
                  <div className="mt-1">
                    <Calendar className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Login Terakhir</p>
                    <p className="font-medium">
                      {format(new Date(userDetails.lastLogin), "d MMMM yyyy, HH:mm", { locale: id })}
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="pt-6 border-t">
              <Button onClick={() => setIsPasswordDialogOpen(true)} variant="outline" className="w-full md:w-auto">
                <Lock className="h-4 w-4 mr-2" />
                Ubah Password
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Edit Profile Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Profil</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleEditSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="edit-namaLengkap">Nama Lengkap</Label>
              <Input
                id="edit-namaLengkap"
                value={editForm.namaLengkap}
                onChange={(e) => setEditForm({ ...editForm, namaLengkap: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-nim">NIM</Label>
              <Input
                id="edit-nim"
                value={editForm.nim}
                onChange={(e) => setEditForm({ ...editForm, nim: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-jurusan">Jurusan</Label>
              <Input
                id="edit-jurusan"
                value={editForm.jurusan}
                onChange={(e) => setEditForm({ ...editForm, jurusan: e.target.value })}
              />
            </div>
            <div className="flex gap-2 justify-end">
              <Button type="button" variant="outline" onClick={() => setIsEditDialogOpen(false)}>
                Batal
              </Button>
              <Button type="submit">Simpan</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Change Password Dialog */}
      <Dialog open={isPasswordDialogOpen} onOpenChange={setIsPasswordDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Ubah Password</DialogTitle>
          </DialogHeader>
          <form onSubmit={handlePasswordSubmit} className="space-y-4">
            {passwordErrors.submit && <p className="text-sm text-destructive">{passwordErrors.submit}</p>}
            <div className="space-y-2">
              <Label htmlFor="oldPassword">Password Lama</Label>
              <Input
                id="oldPassword"
                type="password"
                value={passwordForm.oldPassword}
                onChange={(e) => setPasswordForm({ ...passwordForm, oldPassword: e.target.value })}
              />
              {passwordErrors.oldPassword && <p className="text-sm text-destructive">{passwordErrors.oldPassword}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="newPassword">Password Baru</Label>
              <Input
                id="newPassword"
                type="password"
                value={passwordForm.newPassword}
                onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
              />
              {passwordErrors.newPassword && <p className="text-sm text-destructive">{passwordErrors.newPassword}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="confirmPassword">Konfirmasi Password Baru</Label>
              <Input
                id="confirmPassword"
                type="password"
                value={passwordForm.confirmPassword}
                onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
              />
              {passwordErrors.confirmPassword && (
                <p className="text-sm text-destructive">{passwordErrors.confirmPassword}</p>
              )}
            </div>
            <div className="flex gap-2 justify-end">
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setIsPasswordDialogOpen(false)
                  setPasswordForm({ oldPassword: "", newPassword: "", confirmPassword: "" })
                  setPasswordErrors({})
                }}
              >
                Batal
              </Button>
              <Button type="submit">Ubah Password</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </>
  )
}
