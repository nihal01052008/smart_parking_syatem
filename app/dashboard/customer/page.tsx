"use client"

import Link from "next/link"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { StatsCard } from "@/components/dashboard/stats-card"
import { mockBookings, mockParkingSlots } from "@/lib/mock-data"
import { useAuth } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"
import { Calendar, Car, CreditCard, Clock, ArrowRight, ParkingSquare } from "lucide-react"

export default function CustomerDashboardPage() {
  const { user } = useAuth()

  const activeBookings = mockBookings.filter((b) => b.status === "active").length
  const totalSpent = mockBookings
    .filter((b) => b.status === "completed")
    .reduce((sum, b) => sum + b.amount, 0)
  const availableSlots = mockParkingSlots.filter((s) => s.status === "available").length

  // Get user's latest booking
  const latestBooking = mockBookings.find((b) => b.status === "active")

  return (
    <DashboardLayout title={`Welcome, ${user?.name?.split(" ")[0] || "User"}`} subtitle="Manage your parking bookings" requiredRole="customer">
      {/* Quick Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        <Link href="/dashboard/customer/book">
          <div className="bg-primary/10 border border-primary/20 rounded-xl p-5 hover:bg-primary/15 transition-colors cursor-pointer group">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                  <ParkingSquare className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-medium text-lg">Book a Slot</h3>
                  <p className="text-sm text-muted-foreground">{availableSlots} slots available now</p>
                </div>
              </div>
              <ArrowRight className="w-5 h-5 text-primary group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </Link>
        <Link href="/dashboard/customer/bookings">
          <div className="bg-card border border-border rounded-xl p-5 hover:border-border/80 transition-colors cursor-pointer group">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-muted-foreground" />
                </div>
                <div>
                  <h3 className="font-medium text-lg">My Bookings</h3>
                  <p className="text-sm text-muted-foreground">View booking history</p>
                </div>
              </div>
              <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatsCard title="Active Bookings" value={activeBookings} icon={Calendar} iconColor="text-primary" />
        <StatsCard title="Available Slots" value={availableSlots} icon={Car} iconColor="text-chart-1" />
        <StatsCard title="Total Spent" value={`$${totalSpent}`} icon={CreditCard} iconColor="text-accent" />
        <StatsCard title="Total Bookings" value={mockBookings.length} icon={Clock} iconColor="text-chart-3" />
      </div>

      {/* Current Booking */}
      {latestBooking && (
        <div className="bg-card border border-border rounded-xl p-5 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-medium">Current Booking</h3>
            <span className="px-2 py-0.5 rounded-md text-xs font-medium bg-chart-1/10 text-chart-1">
              Active
            </span>
          </div>
          <div className="flex items-center gap-6 p-4 rounded-lg bg-secondary">
            <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center">
              <Car className="w-8 h-8 text-primary" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-1">
                <span className="font-mono text-lg font-semibold">{latestBooking.slotNumber}</span>
                <span className="text-muted-foreground">|</span>
                <span className="font-mono text-muted-foreground">{latestBooking.vehiclePlate}</span>
              </div>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <span>{latestBooking.startTime}</span>
                <span>-</span>
                <span>{latestBooking.endTime}</span>
              </div>
            </div>
            <Button variant="outline">View Details</Button>
          </div>
        </div>
      )}

      {/* Recent Activity */}
      <div className="bg-card border border-border rounded-xl p-5">
        <h3 className="font-medium mb-4">Recent Activity</h3>
        <div className="space-y-3">
          {mockBookings.slice(0, 4).map((booking) => (
            <div key={booking.id} className="flex items-center justify-between p-3 rounded-lg bg-secondary">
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
                  <p className="font-medium">Slot {booking.slotNumber}</p>
                  <p className="text-xs text-muted-foreground">{booking.startTime}</p>
                </div>
              </div>
              <div className="text-right">
                <span className={`px-2 py-0.5 rounded-md text-xs font-medium ${
                  booking.status === "active" 
                    ? "bg-chart-1/10 text-chart-1" 
                    : booking.status === "completed"
                    ? "bg-primary/10 text-primary"
                    : "bg-muted text-muted-foreground"
                }`}>
                  {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                </span>
                {booking.amount > 0 && (
                  <p className="text-sm font-medium mt-1">${booking.amount}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  )
}
