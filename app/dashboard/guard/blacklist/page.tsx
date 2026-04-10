"use client"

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
import { Ban, Car, Bike, Truck, CheckCircle, Plus } from "lucide-react"

const vehicleIcons = {
  car: Car,
  motorcycle: Bike,
  truck: Truck,
}

export default function GuardBlacklistPage() {
  const blacklistedVehicles = mockVehicles.filter((v) => v.isBlacklisted)

  const blacklistColumns = [
    {
      key: "plate",
      header: "Vehicle",
      render: (vehicle: Vehicle) => {
        const Icon = vehicleIcons[vehicle.type]
        return (
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-destructive/10 flex items-center justify-center">
              <Icon className="w-5 h-5 text-destructive" />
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
    { key: "registeredAt", header: "Blacklisted On" },
    {
      key: "actions",
      header: "",
      render: () => (
        <Button variant="outline" size="sm">
          <CheckCircle className="w-4 h-4 mr-2" />
          Remove
        </Button>
      ),
    },
  ]

  return (
    <DashboardLayout title="Blacklist" subtitle="View blacklisted vehicles" requiredRole="guard">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="bg-card border border-border rounded-xl p-5 flex items-center gap-4 flex-1 mr-4">
          <div className="w-12 h-12 rounded-xl bg-destructive/10 flex items-center justify-center">
            <Ban className="w-6 h-6 text-destructive" />
          </div>
          <div>
            <h3 className="font-medium">Blacklisted Vehicles</h3>
            <p className="text-sm text-muted-foreground">
              {blacklistedVehicles.length} vehicles denied entry
            </p>
          </div>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="destructive">
              <Plus className="w-4 h-4 mr-2" />
              Add to Blacklist
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-card border-border">
            <DialogHeader>
              <DialogTitle>Add to Blacklist</DialogTitle>
              <DialogDescription>
                Blacklist a vehicle to deny entry.
              </DialogDescription>
            </DialogHeader>
            <form className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">License Plate</label>
                <Input placeholder="ABC-1234" className="bg-secondary border-border font-mono" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Reason</label>
                <textarea
                  placeholder="Enter reason for blacklisting..."
                  className="w-full h-24 px-3 py-2 rounded-md bg-secondary border border-border text-sm resize-none"
                />
              </div>
              <Button type="submit" variant="destructive" className="w-full">
                Add to Blacklist
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Blacklist Table */}
      <div className="bg-card border border-border rounded-xl p-5">
        {blacklistedVehicles.length > 0 ? (
          <DataTable data={blacklistedVehicles} columns={blacklistColumns} />
        ) : (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mb-4">
              <CheckCircle className="w-8 h-8 text-chart-1" />
            </div>
            <h3 className="font-medium mb-1">No Blacklisted Vehicles</h3>
            <p className="text-sm text-muted-foreground">All vehicles are in good standing</p>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
