"use client"

import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { StatsCard } from "@/components/dashboard/stats-card"
import { DataTable } from "@/components/dashboard/data-table"
import { ParkingGrid } from "@/components/dashboard/parking-grid"
import { mockParkingSlots, mockEntryLogs, occupancyTrends } from "@/lib/mock-data"
import { Car, Users, ParkingSquare, Activity, TrendingUp, Clock } from "lucide-react"
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts"

const recentActivityColumns = [
  { key: "vehiclePlate", header: "Vehicle" },
  { key: "action", header: "Action", render: (item: typeof mockEntryLogs[0]) => (
    <span className={item.action === "entry" ? "text-chart-1" : "text-chart-3"}>
      {item.action.charAt(0).toUpperCase() + item.action.slice(1)}
    </span>
  )},
  { key: "timestamp", header: "Time" },
  { key: "status", header: "Status", render: (item: typeof mockEntryLogs[0]) => (
    <span className={`px-2 py-0.5 rounded-md text-xs font-medium ${
      item.status === "authorized" 
        ? "bg-chart-1/10 text-chart-1" 
        : item.status === "unauthorized"
        ? "bg-destructive/10 text-destructive"
        : "bg-chart-3/10 text-chart-3"
    }`}>
      {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
    </span>
  )},
]

export default function AdminDashboardPage() {
  const totalSlots = mockParkingSlots.length
  const occupiedSlots = mockParkingSlots.filter((s) => s.status === "occupied").length
  const availableSlots = mockParkingSlots.filter((s) => s.status === "available").length
  const occupancyRate = Math.round((occupiedSlots / totalSlots) * 100)

  return (
    <DashboardLayout title="Dashboard" subtitle="Overview of your parking system" requiredRole="admin">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatsCard
          title="Total Slots"
          value={totalSlots}
          icon={ParkingSquare}
          iconColor="text-primary"
        />
        <StatsCard
          title="Occupied"
          value={occupiedSlots}
          change={12}
          icon={Car}
          iconColor="text-chart-5"
        />
        <StatsCard
          title="Available"
          value={availableSlots}
          change={-5}
          icon={Activity}
          iconColor="text-chart-1"
        />
        <StatsCard
          title="Today's Entries"
          value={mockEntryLogs.length}
          change={8}
          icon={Users}
          iconColor="text-accent"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Occupancy Chart */}
        <div className="lg:col-span-2 bg-card border border-border rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-medium">Occupancy Trends</h3>
              <p className="text-sm text-muted-foreground">Today&apos;s parking activity</p>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <TrendingUp className="w-4 h-4 text-chart-1" />
              <span>{occupancyRate}% current</span>
            </div>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={occupancyTrends}>
                <defs>
                  <linearGradient id="colorOccupancy" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="oklch(0.7 0.15 160)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="oklch(0.7 0.15 160)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.28 0.005 285)" />
                <XAxis dataKey="time" stroke="oklch(0.65 0 0)" fontSize={12} />
                <YAxis stroke="oklch(0.65 0 0)" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "oklch(0.17 0.005 285)",
                    border: "1px solid oklch(0.28 0.005 285)",
                    borderRadius: "8px",
                    color: "oklch(0.98 0 0)",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="occupancy"
                  stroke="oklch(0.7 0.15 160)"
                  fill="url(#colorOccupancy)"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="bg-card border border-border rounded-xl p-5">
          <h3 className="font-medium mb-4">Quick Stats</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 rounded-lg bg-secondary">
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-muted-foreground" />
                <span className="text-sm">Peak Hour</span>
              </div>
              <span className="font-medium">12 PM</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-secondary">
              <div className="flex items-center gap-3">
                <TrendingUp className="w-5 h-5 text-muted-foreground" />
                <span className="text-sm">Avg. Duration</span>
              </div>
              <span className="font-medium">2.5 hrs</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-secondary">
              <div className="flex items-center gap-3">
                <Car className="w-5 h-5 text-muted-foreground" />
                <span className="text-sm">Revenue Today</span>
              </div>
              <span className="font-medium">$1,240</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-secondary">
              <div className="flex items-center gap-3">
                <Users className="w-5 h-5 text-muted-foreground" />
                <span className="text-sm">Active Users</span>
              </div>
              <span className="font-medium">156</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Parking Grid Preview */}
        <div className="bg-card border border-border rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-medium">Parking Overview</h3>
              <p className="text-sm text-muted-foreground">Floor 1 - Sections A & B</p>
            </div>
          </div>
          <ParkingGrid slots={mockParkingSlots.filter((s) => s.floor === 1)} />
        </div>

        {/* Recent Activity */}
        <div className="bg-card border border-border rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-medium">Recent Activity</h3>
              <p className="text-sm text-muted-foreground">Latest entry/exit logs</p>
            </div>
          </div>
          <DataTable data={mockEntryLogs.slice(0, 5)} columns={recentActivityColumns} />
        </div>
      </div>
    </DashboardLayout>
  )
}
