export type SlotStatus = "available" | "occupied" | "reserved" | "special"

export interface ParkingSlot {
  id: string
  number: string
  floor: number
  section: string
  status: SlotStatus
  vehiclePlate?: string
  reservedBy?: string
  reservedUntil?: string
}

export interface Vehicle {
  id: string
  plate: string
  owner: string
  type: "car" | "motorcycle" | "truck"
  isBlacklisted: boolean
  registeredAt: string
}

export interface EntryLog {
  id: string
  vehiclePlate: string
  action: "entry" | "exit"
  timestamp: string
  slotNumber?: string
  status: "authorized" | "unauthorized" | "pending"
  guardName?: string
}

export interface Booking {
  id: string
  slotNumber: string
  customerName: string
  vehiclePlate: string
  startTime: string
  endTime: string
  status: "active" | "completed" | "cancelled"
  amount: number
}

export interface UserRecord {
  id: string
  name: string
  email: string
  role: "admin" | "owner" | "guard" | "customer"
  status: "active" | "inactive"
  createdAt: string
}

// Mock Parking Slots
export const mockParkingSlots: ParkingSlot[] = [
  { id: "1", number: "A01", floor: 1, section: "A", status: "available" },
  { id: "2", number: "A02", floor: 1, section: "A", status: "occupied", vehiclePlate: "ABC-1234" },
  { id: "3", number: "A03", floor: 1, section: "A", status: "reserved", reservedBy: "John Doe", reservedUntil: "2024-01-15 18:00" },
  { id: "4", number: "A04", floor: 1, section: "A", status: "available" },
  { id: "5", number: "A05", floor: 1, section: "A", status: "occupied", vehiclePlate: "XYZ-5678" },
  { id: "6", number: "A06", floor: 1, section: "A", status: "special" },
  { id: "7", number: "B01", floor: 1, section: "B", status: "available" },
  { id: "8", number: "B02", floor: 1, section: "B", status: "occupied", vehiclePlate: "DEF-9012" },
  { id: "9", number: "B03", floor: 1, section: "B", status: "available" },
  { id: "10", number: "B04", floor: 1, section: "B", status: "reserved", reservedBy: "Jane Smith", reservedUntil: "2024-01-15 20:00" },
  { id: "11", number: "B05", floor: 1, section: "B", status: "available" },
  { id: "12", number: "B06", floor: 1, section: "B", status: "occupied", vehiclePlate: "GHI-3456" },
  { id: "13", number: "C01", floor: 2, section: "C", status: "available" },
  { id: "14", number: "C02", floor: 2, section: "C", status: "available" },
  { id: "15", number: "C03", floor: 2, section: "C", status: "occupied", vehiclePlate: "JKL-7890" },
  { id: "16", number: "C04", floor: 2, section: "C", status: "special" },
  { id: "17", number: "C05", floor: 2, section: "C", status: "available" },
  { id: "18", number: "C06", floor: 2, section: "C", status: "reserved", reservedBy: "Bob Wilson", reservedUntil: "2024-01-15 16:00" },
  { id: "19", number: "D01", floor: 2, section: "D", status: "available" },
  { id: "20", number: "D02", floor: 2, section: "D", status: "occupied", vehiclePlate: "MNO-1234" },
  { id: "21", number: "D03", floor: 2, section: "D", status: "available" },
  { id: "22", number: "D04", floor: 2, section: "D", status: "available" },
  { id: "23", number: "D05", floor: 2, section: "D", status: "occupied", vehiclePlate: "PQR-5678" },
  { id: "24", number: "D06", floor: 2, section: "D", status: "available" },
]

// Mock Vehicles
export const mockVehicles: Vehicle[] = [
  { id: "1", plate: "ABC-1234", owner: "John Doe", type: "car", isBlacklisted: false, registeredAt: "2024-01-10" },
  { id: "2", plate: "XYZ-5678", owner: "Jane Smith", type: "car", isBlacklisted: false, registeredAt: "2024-01-08" },
  { id: "3", plate: "DEF-9012", owner: "Bob Wilson", type: "motorcycle", isBlacklisted: false, registeredAt: "2024-01-05" },
  { id: "4", plate: "GHI-3456", owner: "Alice Brown", type: "car", isBlacklisted: true, registeredAt: "2024-01-03" },
  { id: "5", plate: "JKL-7890", owner: "Charlie Davis", type: "truck", isBlacklisted: false, registeredAt: "2024-01-01" },
  { id: "6", plate: "MNO-1234", owner: "Diana Evans", type: "car", isBlacklisted: false, registeredAt: "2023-12-28" },
  { id: "7", plate: "PQR-5678", owner: "Frank Garcia", type: "car", isBlacklisted: false, registeredAt: "2023-12-25" },
  { id: "8", plate: "STU-9012", owner: "Grace Harris", type: "motorcycle", isBlacklisted: true, registeredAt: "2023-12-20" },
]

// Mock Entry Logs
export const mockEntryLogs: EntryLog[] = [
  { id: "1", vehiclePlate: "ABC-1234", action: "entry", timestamp: "2024-01-15 08:30", slotNumber: "A02", status: "authorized", guardName: "Mike Johnson" },
  { id: "2", vehiclePlate: "XYZ-5678", action: "entry", timestamp: "2024-01-15 09:15", slotNumber: "A05", status: "authorized", guardName: "Mike Johnson" },
  { id: "3", vehiclePlate: "GHI-3456", action: "entry", timestamp: "2024-01-15 10:00", slotNumber: "B06", status: "unauthorized", guardName: "Mike Johnson" },
  { id: "4", vehiclePlate: "DEF-9012", action: "exit", timestamp: "2024-01-15 10:30", status: "authorized", guardName: "Mike Johnson" },
  { id: "5", vehiclePlate: "JKL-7890", action: "entry", timestamp: "2024-01-15 11:00", slotNumber: "C03", status: "authorized", guardName: "Tom Williams" },
  { id: "6", vehiclePlate: "MNO-1234", action: "entry", timestamp: "2024-01-15 11:45", slotNumber: "D02", status: "authorized", guardName: "Tom Williams" },
  { id: "7", vehiclePlate: "STU-9012", action: "entry", timestamp: "2024-01-15 12:00", status: "unauthorized", guardName: "Tom Williams" },
  { id: "8", vehiclePlate: "PQR-5678", action: "entry", timestamp: "2024-01-15 12:30", slotNumber: "D05", status: "authorized", guardName: "Tom Williams" },
]

// Mock Bookings
export const mockBookings: Booking[] = [
  { id: "1", slotNumber: "A03", customerName: "John Doe", vehiclePlate: "ABC-1234", startTime: "2024-01-15 14:00", endTime: "2024-01-15 18:00", status: "active", amount: 20 },
  { id: "2", slotNumber: "B04", customerName: "Jane Smith", vehiclePlate: "XYZ-5678", startTime: "2024-01-15 16:00", endTime: "2024-01-15 20:00", status: "active", amount: 20 },
  { id: "3", slotNumber: "C06", customerName: "Bob Wilson", vehiclePlate: "DEF-9012", startTime: "2024-01-15 12:00", endTime: "2024-01-15 16:00", status: "active", amount: 20 },
  { id: "4", slotNumber: "A01", customerName: "Alice Brown", vehiclePlate: "GHI-3456", startTime: "2024-01-14 10:00", endTime: "2024-01-14 14:00", status: "completed", amount: 20 },
  { id: "5", slotNumber: "B02", customerName: "Charlie Davis", vehiclePlate: "JKL-7890", startTime: "2024-01-14 08:00", endTime: "2024-01-14 12:00", status: "completed", amount: 20 },
  { id: "6", slotNumber: "C04", customerName: "Diana Evans", vehiclePlate: "MNO-1234", startTime: "2024-01-13 14:00", endTime: "2024-01-13 18:00", status: "cancelled", amount: 0 },
]

// Mock Users
export const mockUsers: UserRecord[] = [
  { id: "1", name: "Alex Thompson", email: "admin@parkvision.io", role: "admin", status: "active", createdAt: "2023-01-01" },
  { id: "2", name: "Sarah Mitchell", email: "owner@parkvision.io", role: "owner", status: "active", createdAt: "2023-06-15" },
  { id: "3", name: "Mike Johnson", email: "guard1@parkvision.io", role: "guard", status: "active", createdAt: "2023-08-20" },
  { id: "4", name: "Tom Williams", email: "guard2@parkvision.io", role: "guard", status: "active", createdAt: "2023-09-10" },
  { id: "5", name: "Emily Davis", email: "customer@parkvision.io", role: "customer", status: "active", createdAt: "2023-10-05" },
  { id: "6", name: "John Doe", email: "john@example.com", role: "customer", status: "active", createdAt: "2023-11-12" },
  { id: "7", name: "Jane Smith", email: "jane@example.com", role: "customer", status: "inactive", createdAt: "2023-12-01" },
  { id: "8", name: "Bob Wilson", email: "bob@example.com", role: "customer", status: "active", createdAt: "2024-01-05" },
]

// Analytics data
export const occupancyTrends = [
  { time: "6 AM", occupancy: 15 },
  { time: "8 AM", occupancy: 45 },
  { time: "10 AM", occupancy: 72 },
  { time: "12 PM", occupancy: 85 },
  { time: "2 PM", occupancy: 78 },
  { time: "4 PM", occupancy: 68 },
  { time: "6 PM", occupancy: 55 },
  { time: "8 PM", occupancy: 30 },
  { time: "10 PM", occupancy: 12 },
]

export const weeklyStats = [
  { day: "Mon", entries: 120, exits: 115 },
  { day: "Tue", entries: 145, exits: 140 },
  { day: "Wed", entries: 160, exits: 155 },
  { day: "Thu", entries: 135, exits: 130 },
  { day: "Fri", entries: 180, exits: 175 },
  { day: "Sat", entries: 95, exits: 90 },
  { day: "Sun", entries: 65, exits: 60 },
]
