"use client"

import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { DataTable } from "@/components/dashboard/data-table"
import { mockVehicles, type Vehicle } from "@/lib/mock-data"
import { Button } from "@/components/ui/button"
import { Ban, Car, Bike, Truck, CheckCircle } from "lucide-react"

const vehicleIcons = {
  car: Car,
  motorcycle: Bike,
  truck: Truck,
}

export default function AdminBlacklistPage() {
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
    <DashboardLayout title="Blacklist" subtitle="Manage blacklisted vehicles" requiredRole="admin">
      {/* Header */}
      <div className="bg-card border border-border rounded-xl p-5 mb-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-destructive/10 flex items-center justify-center">
            <Ban className="w-6 h-6 text-destructive" />
          </div>
          <div>
            <h3 className="font-medium">Blacklisted Vehicles</h3>
            <p className="text-sm text-muted-foreground">
              {blacklistedVehicles.length} vehicles are currently blacklisted and denied entry
            </p>
          </div>
        </div>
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
            <p className="text-sm text-muted-foreground">All vehicles are currently in good standing</p>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
