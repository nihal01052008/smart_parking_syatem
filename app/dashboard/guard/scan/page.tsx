"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { mockVehicles, mockParkingSlots } from "@/lib/mock-data"
import { ScanLine, Car, CheckCircle, XCircle, AlertTriangle, Loader2 } from "lucide-react"
import { toast } from "sonner"

type ScanResult = {
  plate: string
  status: "authorized" | "unauthorized" | "blacklisted"
  owner?: string
  assignedSlot?: string
} | null

export default function GuardScanPage() {
  const [plateInput, setPlateInput] = useState("")
  const [isScanning, setIsScanning] = useState(false)
  const [scanResult, setScanResult] = useState<ScanResult>(null)

  const handleScan = async () => {
    if (!plateInput.trim()) {
      toast.error("Please enter a plate number")
      return
    }

    setIsScanning(true)
    setScanResult(null)

    // Simulate scanning delay
    await new Promise((resolve) => setTimeout(resolve, 1500))

    const vehicle = mockVehicles.find(
      (v) => v.plate.toLowerCase() === plateInput.toLowerCase()
    )

    if (vehicle) {
      if (vehicle.isBlacklisted) {
        setScanResult({
          plate: vehicle.plate,
          status: "blacklisted",
          owner: vehicle.owner,
        })
        toast.error("Blacklisted vehicle detected!", {
          description: `${vehicle.plate} is not allowed entry.`,
        })
      } else {
        const availableSlot = mockParkingSlots.find((s) => s.status === "available")
        setScanResult({
          plate: vehicle.plate,
          status: "authorized",
          owner: vehicle.owner,
          assignedSlot: availableSlot?.number,
        })
        toast.success("Vehicle authorized", {
          description: `Assigned to slot ${availableSlot?.number}`,
        })
      }
    } else {
      setScanResult({
        plate: plateInput.toUpperCase(),
        status: "unauthorized",
      })
      toast.warning("Unregistered vehicle", {
        description: "This vehicle is not in the system.",
      })
    }

    setIsScanning(false)
  }

  const handleAutoScan = async () => {
    setIsScanning(true)
    setScanResult(null)

    // Simulate AI scanning
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // Pick a random vehicle for demo
    const randomVehicle = mockVehicles[Math.floor(Math.random() * mockVehicles.length)]
    setPlateInput(randomVehicle.plate)

    if (randomVehicle.isBlacklisted) {
      setScanResult({
        plate: randomVehicle.plate,
        status: "blacklisted",
        owner: randomVehicle.owner,
      })
      toast.error("Blacklisted vehicle detected!")
    } else {
      const availableSlot = mockParkingSlots.find((s) => s.status === "available")
      setScanResult({
        plate: randomVehicle.plate,
        status: "authorized",
        owner: randomVehicle.owner,
        assignedSlot: availableSlot?.number,
      })
      toast.success("Vehicle authorized")
    }

    setIsScanning(false)
  }

  const statusConfig = {
    authorized: {
      icon: CheckCircle,
      color: "text-chart-1",
      bgColor: "bg-chart-1/10",
      label: "Authorized",
    },
    unauthorized: {
      icon: AlertTriangle,
      color: "text-chart-3",
      bgColor: "bg-chart-3/10",
      label: "Unregistered",
    },
    blacklisted: {
      icon: XCircle,
      color: "text-destructive",
      bgColor: "bg-destructive/10",
      label: "Blacklisted",
    },
  }

  return (
    <DashboardLayout title="Scan Vehicle" subtitle="Verify and process vehicle entry" requiredRole="guard">
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Scan Input */}
        <div className="bg-card border border-border rounded-xl p-6">
          <div className="text-center mb-6">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <ScanLine className="w-8 h-8 text-primary" />
            </div>
            <h2 className="text-xl font-semibold mb-1">Vehicle Scanner</h2>
            <p className="text-sm text-muted-foreground">
              Scan automatically or enter plate number manually
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex gap-2">
              <Input
                placeholder="Enter plate number (e.g., ABC-1234)"
                value={plateInput}
                onChange={(e) => setPlateInput(e.target.value.toUpperCase())}
                className="bg-secondary border-border font-mono text-lg h-12"
                onKeyDown={(e) => e.key === "Enter" && handleScan()}
              />
              <Button onClick={handleScan} disabled={isScanning} className="h-12 px-6">
                {isScanning ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  "Verify"
                )}
              </Button>
            </div>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-border" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-card px-2 text-muted-foreground">or</span>
              </div>
            </div>

            <Button
              onClick={handleAutoScan}
              disabled={isScanning}
              variant="outline"
              className="w-full h-12"
            >
              {isScanning ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Scanning...
                </>
              ) : (
                <>
                  <ScanLine className="w-4 h-4 mr-2" />
                  Auto Scan (AI Detection)
                </>
              )}
            </Button>
          </div>
        </div>

        {/* Scan Result */}
        {scanResult && (
          <div className="bg-card border border-border rounded-xl p-6">
            <div className="text-center">
              {(() => {
                const config = statusConfig[scanResult.status]
                const Icon = config.icon
                return (
                  <>
                    <div className={`w-16 h-16 rounded-full ${config.bgColor} flex items-center justify-center mx-auto mb-4`}>
                      <Icon className={`w-8 h-8 ${config.color}`} />
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${config.bgColor} ${config.color}`}>
                      {config.label}
                    </span>
                  </>
                )
              })()}

              <div className="mt-6 p-4 rounded-lg bg-secondary">
                <div className="flex items-center justify-center gap-3 mb-3">
                  <Car className="w-6 h-6 text-muted-foreground" />
                  <span className="font-mono text-2xl font-bold">{scanResult.plate}</span>
                </div>
                {scanResult.owner && (
                  <p className="text-sm text-muted-foreground">Owner: {scanResult.owner}</p>
                )}
                {scanResult.assignedSlot && (
                  <p className="text-sm text-primary mt-1">
                    Assigned Slot: <span className="font-semibold">{scanResult.assignedSlot}</span>
                  </p>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 mt-6">
                {scanResult.status === "authorized" && (
                  <Button className="flex-1 h-12 bg-chart-1 hover:bg-chart-1/90 text-primary-foreground">
                    <CheckCircle className="w-5 h-5 mr-2" />
                    Approve Entry
                  </Button>
                )}
                {scanResult.status === "unauthorized" && (
                  <>
                    <Button className="flex-1 h-12 bg-chart-1 hover:bg-chart-1/90 text-primary-foreground">
                      Register & Approve
                    </Button>
                    <Button variant="destructive" className="flex-1 h-12">
                      Deny Entry
                    </Button>
                  </>
                )}
                {scanResult.status === "blacklisted" && (
                  <Button variant="destructive" className="flex-1 h-12">
                    <XCircle className="w-5 h-5 mr-2" />
                    Deny Entry
                  </Button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Recent Scans */}
        <div className="bg-card border border-border rounded-xl p-5">
          <h3 className="font-medium mb-3">Recent Scans</h3>
          <div className="space-y-2">
            {[
              { plate: "ABC-1234", status: "authorized", time: "2 min ago" },
              { plate: "XYZ-5678", status: "authorized", time: "5 min ago" },
              { plate: "GHI-3456", status: "blacklisted", time: "12 min ago" },
            ].map((scan) => (
              <div
                key={scan.plate}
                className="flex items-center justify-between p-3 rounded-lg bg-secondary"
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono font-medium">{scan.plate}</span>
                  <span className={`px-2 py-0.5 rounded text-xs ${statusConfig[scan.status as keyof typeof statusConfig].bgColor} ${statusConfig[scan.status as keyof typeof statusConfig].color}`}>
                    {statusConfig[scan.status as keyof typeof statusConfig].label}
                  </span>
                </div>
                <span className="text-xs text-muted-foreground">{scan.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
