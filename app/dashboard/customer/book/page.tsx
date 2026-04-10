"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { ParkingGrid } from "@/components/dashboard/parking-grid"
import { mockParkingSlots, type ParkingSlot } from "@/lib/mock-data"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Calendar, Clock, Car, CreditCard, CheckCircle } from "lucide-react"
import { toast } from "sonner"

export default function CustomerBookPage() {
  const [selectedSlot, setSelectedSlot] = useState<ParkingSlot | null>(null)
  const [bookingDialogOpen, setBookingDialogOpen] = useState(false)
  const [confirmationDialogOpen, setConfirmationDialogOpen] = useState(false)
  const [selectedFloor, setSelectedFloor] = useState(1)

  const floorSlots = mockParkingSlots.filter((s) => s.floor === selectedFloor)
  const availableSlots = mockParkingSlots.filter((s) => s.status === "available").length

  const handleSlotClick = (slot: ParkingSlot) => {
    if (slot.status === "available") {
      setSelectedSlot(slot)
      setBookingDialogOpen(true)
    }
  }

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault()
    setBookingDialogOpen(false)
    setConfirmationDialogOpen(true)
    toast.success("Booking confirmed!", {
      description: `Slot ${selectedSlot?.number} has been reserved for you.`,
    })
  }

  return (
    <DashboardLayout title="Book a Slot" subtitle="Select an available parking slot" requiredRole="customer">
      {/* Info Banner */}
      <div className="bg-primary/10 border border-primary/20 rounded-xl p-4 mb-6">
        <div className="flex items-center gap-3">
          <Car className="w-5 h-5 text-primary" />
          <div>
            <p className="font-medium">{availableSlots} slots available</p>
            <p className="text-sm text-muted-foreground">Click on a green slot to book</p>
          </div>
        </div>
      </div>

      {/* Floor Selection */}
      <div className="bg-card border border-border rounded-xl p-5 mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-medium">Select Floor</h3>
            <p className="text-sm text-muted-foreground">Choose a floor to view available slots</p>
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
          <h3 className="font-medium">Floor {selectedFloor} - Select a Slot</h3>
          <p className="text-sm text-muted-foreground">
            {floorSlots.filter((s) => s.status === "available").length} of {floorSlots.length} slots available
          </p>
        </div>
        <ParkingGrid slots={floorSlots} onSlotClick={handleSlotClick} showBookButton />
      </div>

      {/* Booking Dialog */}
      <Dialog open={bookingDialogOpen} onOpenChange={setBookingDialogOpen}>
        <DialogContent className="bg-card border-border">
          <DialogHeader>
            <DialogTitle>Book Slot {selectedSlot?.number}</DialogTitle>
            <DialogDescription>
              Fill in the details to complete your booking.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleBooking} className="space-y-4">
            <div className="p-4 rounded-lg bg-secondary">
              <div className="flex items-center gap-3 mb-2">
                <Car className="w-5 h-5 text-primary" />
                <span className="font-mono text-lg font-semibold">{selectedSlot?.number}</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Floor {selectedSlot?.floor}, Section {selectedSlot?.section}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  Date
                </label>
                <Input type="date" defaultValue={new Date().toISOString().split("T")[0]} className="bg-secondary border-border" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  Duration
                </label>
                <select className="w-full h-10 px-3 rounded-md bg-secondary border border-border text-sm">
                  <option value="1">1 hour - $5</option>
                  <option value="2">2 hours - $10</option>
                  <option value="4">4 hours - $20</option>
                  <option value="8">8 hours - $35</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Vehicle Plate</label>
              <Input placeholder="ABC-1234" className="bg-secondary border-border font-mono" />
            </div>

            <div className="p-4 rounded-lg bg-primary/10 border border-primary/20">
              <div className="flex items-center justify-between">
                <span className="text-sm">Total Amount</span>
                <span className="text-lg font-semibold">$20.00</span>
              </div>
            </div>

            <Button type="submit" className="w-full h-12">
              <CreditCard className="w-4 h-4 mr-2" />
              Confirm & Pay
            </Button>
          </form>
        </DialogContent>
      </Dialog>

      {/* Confirmation Dialog */}
      <Dialog open={confirmationDialogOpen} onOpenChange={setConfirmationDialogOpen}>
        <DialogContent className="bg-card border-border text-center">
          <div className="py-6">
            <div className="w-16 h-16 rounded-full bg-chart-1/10 flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-chart-1" />
            </div>
            <h2 className="text-xl font-semibold mb-2">Booking Confirmed!</h2>
            <p className="text-muted-foreground mb-6">
              Your parking slot has been reserved successfully.
            </p>

            <div className="p-4 rounded-lg bg-secondary mb-6">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">Slot</p>
                  <p className="font-mono font-semibold">{selectedSlot?.number}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Floor</p>
                  <p className="font-semibold">{selectedSlot?.floor}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Duration</p>
                  <p className="font-semibold">4 hours</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Amount Paid</p>
                  <p className="font-semibold text-primary">$20.00</p>
                </div>
              </div>
            </div>

            <Button onClick={() => setConfirmationDialogOpen(false)} className="w-full">
              Done
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  )
}
