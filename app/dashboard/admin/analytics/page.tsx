"use client"

import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { StatsCard } from "@/components/dashboard/stats-card"
import { occupancyTrends, weeklyStats } from "@/lib/mock-data"
import { TrendingUp, Users, DollarSign, Clock } from "lucide-react"
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts"

export default function AdminAnalyticsPage() {
  return (
    <DashboardLayout title="Analytics" subtitle="Parking system insights and trends" requiredRole="admin">
      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatsCard title="Weekly Revenue" value="$8,420" change={15} icon={DollarSign} iconColor="text-chart-1" />
        <StatsCard title="Total Visitors" value="1,248" change={8} icon={Users} iconColor="text-accent" />
        <StatsCard title="Avg. Occupancy" value="72%" change={5} icon={TrendingUp} iconColor="text-primary" />
        <StatsCard title="Avg. Duration" value="2.5 hrs" change={-3} icon={Clock} iconColor="text-chart-3" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Occupancy Trends */}
        <div className="bg-card border border-border rounded-xl p-5">
          <div className="mb-4">
            <h3 className="font-medium">Daily Occupancy</h3>
            <p className="text-sm text-muted-foreground">Parking usage throughout the day</p>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={occupancyTrends}>
                <defs>
                  <linearGradient id="colorOcc" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="oklch(0.7 0.15 160)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="oklch(0.7 0.15 160)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.28 0.005 285)" />
                <XAxis dataKey="time" stroke="oklch(0.65 0 0)" fontSize={12} />
                <YAxis stroke="oklch(0.65 0 0)" fontSize={12} unit="%" />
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
                  fill="url(#colorOcc)"
                  strokeWidth={2}
                  name="Occupancy"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Weekly Stats */}
        <div className="bg-card border border-border rounded-xl p-5">
          <div className="mb-4">
            <h3 className="font-medium">Weekly Traffic</h3>
            <p className="text-sm text-muted-foreground">Entries and exits per day</p>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyStats}>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.28 0.005 285)" />
                <XAxis dataKey="day" stroke="oklch(0.65 0 0)" fontSize={12} />
                <YAxis stroke="oklch(0.65 0 0)" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "oklch(0.17 0.005 285)",
                    border: "1px solid oklch(0.28 0.005 285)",
                    borderRadius: "8px",
                    color: "oklch(0.98 0 0)",
                  }}
                />
                <Legend />
                <Bar dataKey="entries" fill="oklch(0.7 0.15 160)" radius={[4, 4, 0, 0]} name="Entries" />
                <Bar dataKey="exits" fill="oklch(0.55 0.2 250)" radius={[4, 4, 0, 0]} name="Exits" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Peak Hours */}
      <div className="bg-card border border-border rounded-xl p-5">
        <div className="mb-4">
          <h3 className="font-medium">Peak Hours Analysis</h3>
          <p className="text-sm text-muted-foreground">Busiest times for parking</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3">
          {occupancyTrends.map((item) => (
            <div
              key={item.time}
              className="p-3 rounded-lg bg-secondary text-center"
            >
              <p className="text-xs text-muted-foreground mb-1">{item.time}</p>
              <p className="text-lg font-semibold">{item.occupancy}%</p>
              <div className="mt-2 h-1.5 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary rounded-full transition-all"
                  style={{ width: `${item.occupancy}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  )
}
