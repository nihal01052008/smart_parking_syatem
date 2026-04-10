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
import { Plus, Search, Shield, MoreHorizontal, Pencil, Trash2 } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export default function OwnerGuardsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const guards = mockUsers.filter((u) => u.role === "guard")

  const filteredGuards = guards.filter(
    (guard) =>
      guard.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      guard.email.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const guardColumns = [
    {
      key: "name",
      header: "Guard",
      render: (guard: UserRecord) => (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
            <Shield className="w-5 h-5 text-accent" />
          </div>
          <div>
            <p className="font-medium">{guard.name}</p>
            <p className="text-xs text-muted-foreground">{guard.email}</p>
          </div>
        </div>
      ),
    },
    {
      key: "status",
      header: "Status",
      render: (guard: UserRecord) => (
        <span className={`px-2 py-0.5 rounded-md text-xs font-medium ${
          guard.status === "active" 
            ? "bg-chart-1/10 text-chart-1" 
            : "bg-muted text-muted-foreground"
        }`}>
          {guard.status.charAt(0).toUpperCase() + guard.status.slice(1)}
        </span>
      ),
    },
    { key: "createdAt", header: "Joined" },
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
              Remove
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ),
    },
  ]

  return (
    <DashboardLayout title="Guards Management" subtitle="Manage your security staff" requiredRole="owner">
      {/* Header Actions */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search guards..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 bg-card border-border"
          />
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Add Guard
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-card border-border">
            <DialogHeader>
              <DialogTitle>Add New Guard</DialogTitle>
              <DialogDescription>
                Create a new guard account for your facility.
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
                <label className="text-sm font-medium">Phone</label>
                <Input type="tel" placeholder="Enter phone number" className="bg-secondary border-border" />
              </div>
              <Button type="submit" className="w-full">Add Guard</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-card border border-border rounded-xl p-4">
          <p className="text-2xl font-semibold">{guards.length}</p>
          <p className="text-xs text-muted-foreground">Total Guards</p>
        </div>
        <div className="bg-card border border-border rounded-xl p-4">
          <p className="text-2xl font-semibold text-chart-1">{guards.filter((g) => g.status === "active").length}</p>
          <p className="text-xs text-muted-foreground">Active</p>
        </div>
      </div>

      {/* Guards Table */}
      <div className="bg-card border border-border rounded-xl p-5">
        <DataTable data={filteredGuards} columns={guardColumns} />
      </div>
    </DashboardLayout>
  )
}
