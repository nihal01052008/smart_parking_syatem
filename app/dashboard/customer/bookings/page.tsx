"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { DataTable } from "@/components/dashboard/data-table"
import { mockBookings, type Booking } from "@/lib/mock-data"
import { Button } from "@/components/ui/button"
import { Calendar, Car, Clock, CheckCircle, XCircle } from "lucide-react"

export default function CustomerBookingsPage() {
  const [filterStatus, setFilterStatus] = useState<"all" | "active" | "completed" | "cancelled">("all")

  const filteredBookings = mockBookings.filter((booking) => {
    return filterStatus === "all" || booking.status === filterStatus
  })

  const bookingColumns = [
    {
      key: "slotNumber",
      header: "Slot",
      render: (booking: Booking) => (
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
            booking.status === "active" 
              ? "bg-chart-1/10" 
              : booking.status === "completed"
              ? "bg-primary/10"
              : "bg-muted"
          }`}>
            <Car className={`w-5 h-5 ${
              booking.status === "active" 
                ? "text-chart-1" 
                : booking.status === "completed"
                ? "text-primary"
                : "text-muted-foreground"
            }`} />
          </div>
          <div>
            <p className="font-mono font-medium">{booking.slotNumber}</p>
            <p className="text-xs text-muted-foreground">{booking.vehiclePlate}</p>
          </div>
        </div>
      ),
    },
    {
      key: "startTime",
      header: "Date & Time",
      render: (booking: Booking) => (
        <div>
          <p className="text-sm">{booking.startTime}</p>
          <p className="text-xs text-muted-foreground">to {booking.endTime}</p>
        </div>
      ),
    },
    {
      key: "status",
      header: "Status",
      render: (booking: Booking) => (
        <span className={`px-2 py-0.5 rounded-md text-xs font-medium ${
          booking.status === "active" 
            ? "bg-chart-1/10 text-chart-1" 
            : booking.status === "completed"
            ? "bg-primary/10 text-primary"
            : "bg-muted text-muted-foreground"
        }`}>
          {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
        </span>
      ),
    },
    {
      key: "amount",
      header: "Amount",
      render: (booking: Booking) => (
        <span className="font-medium">${booking.amount}</span>
      ),
    },
  ]

  const activeCount = mockBookings.filter((b) => b.status === "active").length
  const completedCount = mockBookings.filter((b) => b.status === "completed").length
  const cancelledCount = mockBookings.filter((b) => b.status === "cancelled").length

  return (
    <DashboardLayout title="My Bookings" subtitle="View and manage your parking reservations" requiredRole="customer">
      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        <div className="bg-card border border-border rounded-xl p-4">
          <div className="flex items-center gap-2 mb-1">
            <Calendar className="w-4 h-4 text-muted-foreground" />
            <p className="text-xs text-muted-foreground">Total</p>
          </div>
          <p className="text-2xl font-semibold">{mockBookings.length}</p>
        </div>
        <div className="bg-card border border-border rounded-xl p-4">
          <div className="flex items-center gap-2 mb-1">
            <Clock className="w-4 h-4 text-chart-1" />
            <p className="text-xs text-muted-foreground">Active</p>
          </div>
          <p className="text-2xl font-semibold text-chart-1">{activeCount}</p>
        </div>
        <div className="bg-card border border-border rounded-xl p-4">
          <div className="flex items-center gap-2 mb-1">
            <CheckCircle className="w-4 h-4 text-primary" />
            <p className="text-xs text-muted-foreground">Completed</p>
          </div>
          <p className="text-2xl font-semibold">{completedCount}</p>
        </div>
        <div className="bg-card border border-border rounded-xl p-4">
          <div className="flex items-center gap-2 mb-1">
            <XCircle className="w-4 h-4 text-muted-foreground" />
            <p className="text-xs text-muted-foreground">Cancelled</p>
          </div>
          <p className="text-2xl font-semibold text-muted-foreground">{cancelledCount}</p>
        </div>
      </div>

      {/* Filter */}
      <div className="flex gap-2 mb-6">
        {(["all", "active", "completed", "cancelled"] as const).map((status) => (
          <Button
            key={status}
            variant={filterStatus === status ? "default" : "outline"}
            size="sm"
            onClick={() => setFilterStatus(status)}
            className="capitalize"
          >
            {status}
          </Button>
        ))}
      </div>

      {/* Bookings Table */}
      <div className="bg-card border border-border rounded-xl p-5">
        <DataTable data={filteredBookings} columns={bookingColumns} emptyMessage="No bookings found" />
      </div>
    </DashboardLayout>
  )
}
