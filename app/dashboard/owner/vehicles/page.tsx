"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { DataTable } from "@/components/dashboard/data-table"
import { mockVehicles, type Vehicle } from "@/lib/mock-data"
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
import { Plus, Search, Car, Bike, Truck, Ban } from "lucide-react"

const vehicleIcons = {
  car: Car,
  motorcycle: Bike,
  truck: Truck,
}

export default function OwnerVehiclesPage() {
  const [searchQuery, setSearchQuery] = useState("")

  const filteredVehicles = mockVehicles.filter(
    (vehicle) =>
      vehicle.plate.toLowerCase().includes(searchQuery.toLowerCase()) ||
      vehicle.owner.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const vehicleColumns = [
    {
      key: "plate",
      header: "Vehicle",
      render: (vehicle: Vehicle) => {
        const Icon = vehicleIcons[vehicle.type]
        return (
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center">
              <Icon className="w-5 h-5 text-muted-foreground" />
            </div>
            <div>
              <p className="font-mono font-medium">{vehicle.plate}</p>
              <p className="text-xs text-muted-foreground capitalize">{vehicle.type}</p>
            </div>
          </div>
        )
      },
    },
    { key: "owner", header: "Owner" },
    {
      key: "isBlacklisted",
      header: "Status",
      render: (vehicle: Vehicle) => (
        <span className={`px-2 py-0.5 rounded-md text-xs font-medium ${
          vehicle.isBlacklisted 
            ? "bg-destructive/10 text-destructive" 
            : "bg-chart-1/10 text-chart-1"
        }`}>
          {vehicle.isBlacklisted ? "Blacklisted" : "Active"}
        </span>
      ),
    },
    { key: "registeredAt", header: "Registered" },
    {
      key: "actions",
      header: "",
      render: (vehicle: Vehicle) => (
        <Button variant="ghost" size="sm" className={vehicle.isBlacklisted ? "text-chart-1" : "text-destructive"}>
          <Ban className="w-4 h-4 mr-1" />
          {vehicle.isBlacklisted ? "Unblock" : "Block"}
        </Button>
      ),
    },
  ]

  return (
    <DashboardLayout title="Vehicles" subtitle="Manage registered vehicles" requiredRole="owner">
      {/* Header */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search vehicles..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 bg-card border-border"
          />
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Add Vehicle
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-card border-border">
            <DialogHeader>
              <DialogTitle>Register Vehicle</DialogTitle>
              <DialogDescription>Add a new vehicle to the system.</DialogDescription>
            </DialogHeader>
            <form className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">License Plate</label>
                <Input placeholder="ABC-1234" className="bg-secondary border-border font-mono" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Owner Name</label>
                <Input placeholder="Enter owner name" className="bg-secondary border-border" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Vehicle Type</label>
                <select className="w-full h-10 px-3 rounded-md bg-secondary border border-border text-sm">
                  <option value="car">Car</option>
                  <option value="motorcycle">Motorcycle</option>
                  <option value="truck">Truck</option>
                </select>
              </div>
              <Button type="submit" className="w-full">Register</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        <div className="bg-card border border-border rounded-xl p-4">
          <p className="text-2xl font-semibold">{mockVehicles.length}</p>
          <p className="text-xs text-muted-foreground">Total</p>
        </div>
        <div className="bg-card border border-border rounded-xl p-4">
          <p className="text-2xl font-semibold">{mockVehicles.filter((v) => !v.isBlacklisted).length}</p>
          <p className="text-xs text-muted-foreground">Active</p>
        </div>
        <div className="bg-card border border-border rounded-xl p-4">
          <p className="text-2xl font-semibold text-destructive">{mockVehicles.filter((v) => v.isBlacklisted).length}</p>
          <p className="text-xs text-muted-foreground">Blacklisted</p>
        </div>
        <div className="bg-card border border-border rounded-xl p-4">
          <p className="text-2xl font-semibold">{mockVehicles.filter((v) => v.type === "car").length}</p>
          <p className="text-xs text-muted-foreground">Cars</p>
        </div>
      </div>

      {/* Vehicles Table */}
      <div className="bg-card border border-border rounded-xl p-5">
        <DataTable data={filteredVehicles} columns={vehicleColumns} />
      </div>
    </DashboardLayout>
  )
}
