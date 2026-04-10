"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { ParkingGrid } from "@/components/dashboard/parking-grid"
import { StatsCard } from "@/components/dashboard/stats-card"
import { mockParkingSlots } from "@/lib/mock-data"
import { Button } from "@/components/ui/button"
import { ParkingSquare, Car, Clock, Activity } from "lucide-react"

export default function AdminParkingPage() {
  const [selectedFloor, setSelectedFloor] = useState(1)

  const totalSlots = mockParkingSlots.length
  const occupiedSlots = mockParkingSlots.filter((s) => s.status === "occupied").length
  const availableSlots = mockParkingSlots.filter((s) => s.status === "available").length
  const reservedSlots = mockParkingSlots.filter((s) => s.status === "reserved").length

  const floorSlots = mockParkingSlots.filter((s) => s.floor === selectedFloor)

  return (
    <DashboardLayout title="Parking Control" subtitle="Manage and monitor parking slots" requiredRole="admin">
      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatsCard title="Total Slots" value={totalSlots} icon={ParkingSquare} iconColor="text-primary" />
        <StatsCard title="Occupied" value={occupiedSlots} icon={Car} iconColor="text-chart-5" />
        <StatsCard title="Available" value={availableSlots} icon={Activity} iconColor="text-chart-1" />
        <StatsCard title="Reserved" value={reservedSlots} icon={Clock} iconColor="text-chart-3" />
      </div>

      {/* Floor Selection */}
      <div className="bg-card border border-border rounded-xl p-5 mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-medium">Select Floor</h3>
            <p className="text-sm text-muted-foreground">View parking slots by floor</p>
          </div>
          <div className="flex gap-2">
            {[1, 2].map((floor) => (
              <Button
                key={floor}
                variant={selectedFloor === floor ? "default" : "outline"}
                onClick={() => setSelectedFloor(floor)}
              >
                Floor {floor}
              </Button>
            ))}
          </div>
        </div>
      </div>

      {/* Parking Grid */}
      <div className="bg-card border border-border rounded-xl p-5">
        <div className="mb-4">
          <h3 className="font-medium">Floor {selectedFloor} - Parking Layout</h3>
          <p className="text-sm text-muted-foreground">
            {floorSlots.filter((s) => s.status === "available").length} of {floorSlots.length} slots available
          </p>
        </div>
        <ParkingGrid slots={floorSlots} />
      </div>
    </DashboardLayout>
  )
}
