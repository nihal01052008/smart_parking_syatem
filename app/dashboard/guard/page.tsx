"use client"

import { useState, useEffect } from "react"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { Button } from "@/components/ui/button"
import { mockParkingSlots } from "@/lib/mock-data"
import { Camera, Circle, ScanLine, Car, Clock } from "lucide-react"

export default function GuardCameraPage() {
  const [isRecording, setIsRecording] = useState(true)
  const [currentTime, setCurrentTime] = useState("")

  useEffect(() => {
    const updateTime = () => {
      setCurrentTime(new Date().toLocaleTimeString())
    }
    updateTime()
    const interval = setInterval(updateTime, 1000)
    return () => clearInterval(interval)
  }, [])

  const availableSlots = mockParkingSlots.filter((s) => s.status === "available").length
  const occupiedSlots = mockParkingSlots.filter((s) => s.status === "occupied").length

  return (
    <DashboardLayout title="Live Camera" subtitle="Monitor entry/exit points" requiredRole="guard">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Camera Feed */}
        <div className="lg:col-span-2">
          <div className="bg-card border border-border rounded-xl overflow-hidden">
            {/* Camera Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-border">
              <div className="flex items-center gap-2">
                <Camera className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm font-medium">Main Entrance</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5">
                  <Circle className={`w-2 h-2 ${isRecording ? "fill-destructive text-destructive animate-pulse" : "fill-muted text-muted"}`} />
                  <span className="text-xs text-muted-foreground">{isRecording ? "LIVE" : "PAUSED"}</span>
                </div>
                <span className="text-xs font-mono text-muted-foreground">{currentTime}</span>
              </div>
            </div>

            {/* Camera Feed (Mock) */}
            <div className="aspect-video bg-secondary relative flex items-center justify-center">
              <div className="absolute inset-0 bg-gradient-to-br from-secondary to-muted opacity-50" />
              <div className="relative z-10 text-center">
                <div className="w-20 h-20 rounded-full bg-card/50 backdrop-blur flex items-center justify-center mx-auto mb-4">
                  <Camera className="w-10 h-10 text-muted-foreground" />
                </div>
                <p className="text-muted-foreground text-sm">Camera Feed Simulation</p>
                <p className="text-xs text-muted-foreground mt-1">Main Entrance - CAM01</p>
              </div>

              {/* Overlay Elements */}
              <div className="absolute top-4 left-4 px-2 py-1 rounded bg-card/80 backdrop-blur text-xs font-mono">
                CAM01 | 1080p
              </div>
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                <div className="px-2 py-1 rounded bg-card/80 backdrop-blur text-xs">
                  {new Date().toLocaleDateString()}
                </div>
                <div className="px-2 py-1 rounded bg-primary/80 backdrop-blur text-xs text-primary-foreground">
                  AI Detection Active
                </div>
              </div>
            </div>

            {/* Camera Controls */}
            <div className="flex items-center justify-between px-4 py-3 border-t border-border">
              <div className="flex gap-2">
                <Button
                  variant={isRecording ? "destructive" : "default"}
                  size="sm"
                  onClick={() => setIsRecording(!isRecording)}
                >
                  <Circle className="w-3 h-3 mr-1 fill-current" />
                  {isRecording ? "Pause" : "Resume"}
                </Button>
                <Button variant="outline" size="sm">
                  <ScanLine className="w-4 h-4 mr-1" />
                  Scan Now
                </Button>
              </div>
              <div className="flex gap-2">
                <Button variant="ghost" size="sm">CAM 1</Button>
                <Button variant="ghost" size="sm">CAM 2</Button>
                <Button variant="ghost" size="sm">CAM 3</Button>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Stats & Actions */}
        <div className="space-y-4">
          {/* Quick Stats */}
          <div className="bg-card border border-border rounded-xl p-4">
            <h3 className="font-medium mb-3">Quick Stats</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 rounded-lg bg-secondary">
                <div className="flex items-center gap-2">
                  <Car className="w-4 h-4 text-chart-1" />
                  <span className="text-sm">Available</span>
                </div>
                <span className="font-semibold">{availableSlots}</span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg bg-secondary">
                <div className="flex items-center gap-2">
                  <Car className="w-4 h-4 text-chart-5" />
                  <span className="text-sm">Occupied</span>
                </div>
                <span className="font-semibold">{occupiedSlots}</span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg bg-secondary">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm">Today&apos;s Entries</span>
                </div>
                <span className="font-semibold">47</span>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-card border border-border rounded-xl p-4">
            <h3 className="font-medium mb-3">Quick Actions</h3>
            <div className="space-y-2">
              <Button className="w-full justify-start" variant="outline">
                <ScanLine className="w-4 h-4 mr-2" />
                Manual Scan
              </Button>
              <Button className="w-full justify-start bg-chart-1 hover:bg-chart-1/90 text-primary-foreground">
                Approve Entry
              </Button>
              <Button className="w-full justify-start" variant="destructive">
                Deny Entry
              </Button>
            </div>
          </div>

          {/* Last Detection */}
          <div className="bg-card border border-border rounded-xl p-4">
            <h3 className="font-medium mb-3">Last Detection</h3>
            <div className="p-3 rounded-lg bg-secondary">
              <p className="font-mono text-lg font-semibold mb-1">ABC-1234</p>
              <p className="text-xs text-muted-foreground">Detected 2 minutes ago</p>
              <div className="mt-2 flex items-center gap-2">
                <span className="px-2 py-0.5 rounded text-xs bg-chart-1/10 text-chart-1">Authorized</span>
                <span className="text-xs text-muted-foreground">Slot A02</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
