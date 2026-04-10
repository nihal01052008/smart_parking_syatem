"use client"

import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { StatsCard } from "@/components/dashboard/stats-card"
import { ParkingGrid } from "@/components/dashboard/parking-grid"
import { DataTable } from "@/components/dashboard/data-table"
import { mockParkingSlots, mockEntryLogs, mockUsers } from "@/lib/mock-data"
import { ParkingSquare, Car, Shield, Activity } from "lucide-react"

const recentActivityColumns = [
  { key: "vehiclePlate", header: "Vehicle" },
  { key: "action", header: "Action", render: (item: typeof mockEntryLogs[0]) => (
    <span className={item.action === "entry" ? "text-chart-1" : "text-chart-3"}>
      {item.action.charAt(0).toUpperCase() + item.action.slice(1)}
    </span>
  )},
  { key: "timestamp", header: "Time" },
  { key: "guardName", header: "Guard" },
]

export default function OwnerDashboardPage() {
  const totalSlots = mockParkingSlots.length
  const occupiedSlots = mockParkingSlots.filter((s) => s.status === "occupied").length
  const availableSlots = mockParkingSlots.filter((s) => s.status === "available").length
  const guardsCount = mockUsers.filter((u) => u.role === "guard").length

  return (
    <DashboardLayout title="Dashboard" subtitle="Your parking facility overview" requiredRole="owner">
      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatsCard title="Total Slots" value={totalSlots} icon={ParkingSquare} iconColor="text-primary" />
        <StatsCard title="Occupied" value={occupiedSlots} change={8} icon={Car} iconColor="text-chart-5" />
        <StatsCard title="Available" value={availableSlots} icon={Activity} iconColor="text-chart-1" />
        <StatsCard title="Active Guards" value={guardsCount} icon={Shield} iconColor="text-accent" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Parking Overview */}
        <div className="bg-card border border-border rounded-xl p-5">
          <div className="mb-4">
            <h3 className="font-medium">Parking Overview</h3>
            <p className="text-sm text-muted-foreground">Current slot status</p>
          </div>
          <ParkingGrid slots={mockParkingSlots.slice(0, 12)} />
        </div>

        {/* Recent Activity */}
        <div className="bg-card border border-border rounded-xl p-5">
          <div className="mb-4">
            <h3 className="font-medium">Recent Activity</h3>
            <p className="text-sm text-muted-foreground">Latest entry/exit logs</p>
          </div>
          <DataTable data={mockEntryLogs.slice(0, 6)} columns={recentActivityColumns} />
        </div>
      </div>
    </DashboardLayout>
  )
}
