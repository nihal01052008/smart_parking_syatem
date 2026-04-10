"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import type { ParkingSlot } from "@/lib/mock-data"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Car, Clock, User } from "lucide-react"

interface ParkingGridProps {
  slots: ParkingSlot[]
  onSlotClick?: (slot: ParkingSlot) => void
  showBookButton?: boolean
}

const statusColors = {
  available: "bg-slot-available hover:bg-slot-available/80 text-primary-foreground",
  occupied: "bg-slot-occupied hover:bg-slot-occupied/80 text-foreground",
  reserved: "bg-slot-reserved hover:bg-slot-reserved/80 text-primary-foreground",
  special: "bg-slot-special hover:bg-slot-special/80 text-foreground",
}

const statusLabels = {
  available: "Available",
  occupied: "Occupied",
  reserved: "Reserved",
  special: "Special",
}

export function ParkingGrid({ slots, onSlotClick, showBookButton = false }: ParkingGridProps) {
  const [selectedSlot, setSelectedSlot] = useState<ParkingSlot | null>(null)

  const handleSlotClick = (slot: ParkingSlot) => {
    setSelectedSlot(slot)
    onSlotClick?.(slot)
  }

  // Group slots by section
  const sections = slots.reduce(
    (acc, slot) => {
      if (!acc[slot.section]) {
        acc[slot.section] = []
      }
      acc[slot.section].push(slot)
      return acc
    },
    {} as Record<string, ParkingSlot[]>
  )

  return (
    <>
      <div className="space-y-6">
        {/* Legend */}
        <div className="flex flex-wrap gap-4">
          {(Object.keys(statusColors) as Array<keyof typeof statusColors>).map((status) => (
            <div key={status} className="flex items-center gap-2">
              <div className={cn("w-4 h-4 rounded", statusColors[status].split(" ")[0])} />
              <span className="text-sm text-muted-foreground">{statusLabels[status]}</span>
            </div>
          ))}
        </div>

        {/* Sections */}
        {Object.entries(sections).map(([section, sectionSlots]) => (
          <div key={section}>
            <h3 className="text-sm font-medium text-muted-foreground mb-3">Section {section}</h3>
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2">
              {sectionSlots.map((slot) => (
                <button
                  key={slot.id}
                  onClick={() => handleSlotClick(slot)}
                  className={cn(
                    "aspect-[4/3] rounded-lg flex flex-col items-center justify-center transition-all duration-200 hover:scale-105 hover:shadow-lg",
                    statusColors[slot.status]
                  )}
                >
                  <Car className="w-5 h-5 mb-1 opacity-70" />
                  <span className="text-sm font-medium">{slot.number}</span>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Slot Details Modal */}
      <Dialog open={!!selectedSlot} onOpenChange={() => setSelectedSlot(null)}>
        <DialogContent className="bg-card border-border">
          <DialogHeader>
            <DialogTitle>Slot {selectedSlot?.number}</DialogTitle>
            <DialogDescription>
              Floor {selectedSlot?.floor}, Section {selectedSlot?.section}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary">
              <div
                className={cn(
                  "w-10 h-10 rounded-lg flex items-center justify-center",
                  selectedSlot && statusColors[selectedSlot.status].split(" ")[0]
                )}
              >
                <Car className="w-5 h-5 text-foreground" />
              </div>
              <div>
                <p className="font-medium">
                  {selectedSlot && statusLabels[selectedSlot.status]}
                </p>
                <p className="text-sm text-muted-foreground">Current status</p>
              </div>
            </div>

            {selectedSlot?.vehiclePlate && (
              <div className="flex items-center gap-3">
                <Car className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm">Vehicle: {selectedSlot.vehiclePlate}</span>
              </div>
            )}

            {selectedSlot?.reservedBy && (
              <>
                <div className="flex items-center gap-3">
                  <User className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm">Reserved by: {selectedSlot.reservedBy}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm">Until: {selectedSlot.reservedUntil}</span>
                </div>
              </>
            )}

            {showBookButton && selectedSlot?.status === "available" && (
              <Button className="w-full" onClick={() => setSelectedSlot(null)}>
                Book This Slot
              </Button>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
