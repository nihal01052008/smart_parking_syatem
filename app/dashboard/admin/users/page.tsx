"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { DataTable } from "@/components/dashboard/data-table"
import { mockUsers, type UserRecord } from "@/lib/mock-data"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Plus, Search, Shield, Building2, UserCheck, Car, MoreHorizontal, Pencil, Trash2 } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const roleIcons = {
  admin: Shield,
  owner: Building2,
  guard: UserCheck,
  customer: Car,
}

const roleBadgeStyles = {
  admin: "bg-primary/10 text-primary",
  owner: "bg-accent/10 text-accent",
  guard: "bg-chart-3/10 text-chart-3",
  customer: "bg-chart-4/10 text-chart-4",
}

export default function AdminUsersPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedRole, setSelectedRole] = useState<string | null>(null)

  const filteredUsers = mockUsers.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesRole = !selectedRole || user.role === selectedRole
    return matchesSearch && matchesRole
  })

  const userColumns = [
    {
      key: "name",
      header: "User",
      render: (user: UserRecord) => (
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary text-sm font-medium">
            {user.name.charAt(0)}
          </div>
          <div>
            <p className="font-medium">{user.name}</p>
            <p className="text-xs text-muted-foreground">{user.email}</p>
          </div>
        </div>
      ),
    },
    {
      key: "role",
      header: "Role",
      render: (user: UserRecord) => {
        const Icon = roleIcons[user.role]
        return (
          <div className="flex items-center gap-2">
            <span className={`px-2 py-1 rounded-md text-xs font-medium flex items-center gap-1.5 ${roleBadgeStyles[user.role]}`}>
              <Icon className="w-3 h-3" />
              {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
            </span>
          </div>
        )
      },
    },
    {
      key: "status",
      header: "Status",
      render: (user: UserRecord) => (
        <span className={`px-2 py-0.5 rounded-md text-xs font-medium ${
          user.status === "active" 
            ? "bg-chart-1/10 text-chart-1" 
            : "bg-muted text-muted-foreground"
        }`}>
          {user.status.charAt(0).toUpperCase() + user.status.slice(1)}
        </span>
      ),
    },
    { key: "createdAt", header: "Created" },
    {
      key: "actions",
      header: "",
      render: () => (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <MoreHorizontal className="w-4 h-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="bg-card border-border">
            <DropdownMenuItem className="cursor-pointer">
              <Pencil className="w-4 h-4 mr-2" />
              Edit
            </DropdownMenuItem>
            <DropdownMenuItem className="cursor-pointer text-destructive">
              <Trash2 className="w-4 h-4 mr-2" />
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ),
    },
  ]

  return (
    <DashboardLayout title="Manage Users" subtitle="Add, edit, and manage user accounts" requiredRole="admin">
      {/* Header Actions */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search users..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 bg-card border-border"
          />
        </div>
        <div className="flex gap-2">
          {["admin", "owner", "guard", "customer"].map((role) => (
            <Button
              key={role}
              variant={selectedRole === role ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedRole(selectedRole === role ? null : role)}
              className="capitalize"
            >
              {role}
            </Button>
          ))}
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Add User
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-card border-border">
            <DialogHeader>
              <DialogTitle>Add New User</DialogTitle>
              <DialogDescription>
                Create a new user account with the specified role.
              </DialogDescription>
            </DialogHeader>
            <form className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Name</label>
                <Input placeholder="Enter name" className="bg-secondary border-border" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Email</label>
                <Input type="email" placeholder="Enter email" className="bg-secondary border-border" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Role</label>
                <select className="w-full h-10 px-3 rounded-md bg-secondary border border-border text-sm">
                  <option value="admin">Admin</option>
                  <option value="owner">Owner</option>
                  <option value="guard">Guard</option>
                  <option value="customer">Customer</option>
                </select>
              </div>
              <Button type="submit" className="w-full">Create User</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        {["admin", "owner", "guard", "customer"].map((role) => {
          const count = mockUsers.filter((u) => u.role === role).length
          const Icon = roleIcons[role as keyof typeof roleIcons]
          return (
            <div key={role} className="bg-card border border-border rounded-xl p-4">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${roleBadgeStyles[role as keyof typeof roleBadgeStyles]}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-2xl font-semibold">{count}</p>
                  <p className="text-xs text-muted-foreground capitalize">{role}s</p>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Users Table */}
      <div className="bg-card border border-border rounded-xl p-5">
        <DataTable data={filteredUsers} columns={userColumns} />
      </div>
    </DashboardLayout>
  )
}
