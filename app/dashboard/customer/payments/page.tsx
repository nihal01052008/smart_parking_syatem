"use client"

import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { DataTable } from "@/components/dashboard/data-table"
import { mockBookings, type Booking } from "@/lib/mock-data"
import { Button } from "@/components/ui/button"
import { CreditCard, Download, CheckCircle, Clock, DollarSign } from "lucide-react"

// Generate payment records from bookings
const payments = mockBookings
  .filter((b) => b.status === "completed" || b.status === "active")
  .map((booking, index) => ({
    id: `PAY-${1000 + index}`,
    bookingId: booking.id,
    slotNumber: booking.slotNumber,
    amount: booking.amount,
    date: booking.startTime.split(" ")[0],
    status: booking.status === "completed" ? "paid" : "pending",
  }))

export default function CustomerPaymentsPage() {
  const totalSpent = payments.filter((p) => p.status === "paid").reduce((sum, p) => sum + p.amount, 0)
  const pendingAmount = payments.filter((p) => p.status === "pending").reduce((sum, p) => sum + p.amount, 0)

  const paymentColumns = [
    {
      key: "id",
      header: "Transaction ID",
      render: (payment: typeof payments[0]) => (
        <span className="font-mono text-sm">{payment.id}</span>
      ),
    },
    {
      key: "slotNumber",
      header: "Slot",
      render: (payment: typeof payments[0]) => (
        <span className="font-mono">{payment.slotNumber}</span>
      ),
    },
    { key: "date", header: "Date" },
    {
      key: "amount",
      header: "Amount",
      render: (payment: typeof payments[0]) => (
        <span className="font-medium">${payment.amount}</span>
      ),
    },
    {
      key: "status",
      header: "Status",
      render: (payment: typeof payments[0]) => (
        <span className={`px-2 py-0.5 rounded-md text-xs font-medium ${
          payment.status === "paid" 
            ? "bg-chart-1/10 text-chart-1" 
            : "bg-chart-3/10 text-chart-3"
        }`}>
          {payment.status.charAt(0).toUpperCase() + payment.status.slice(1)}
        </span>
      ),
    },
    {
      key: "actions",
      header: "",
      render: (payment: typeof payments[0]) => (
        payment.status === "paid" ? (
          <Button variant="ghost" size="sm">
            <Download className="w-4 h-4 mr-1" />
            Receipt
          </Button>
        ) : (
          <Button size="sm">Pay Now</Button>
        )
      ),
    },
  ]

  return (
    <DashboardLayout title="Payment History" subtitle="View your transactions and receipts" requiredRole="customer">
      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="bg-card border border-border rounded-xl p-5">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-semibold">${totalSpent}</p>
              <p className="text-xs text-muted-foreground">Total Spent</p>
            </div>
          </div>
        </div>
        <div className="bg-card border border-border rounded-xl p-5">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-chart-3/10 flex items-center justify-center">
              <Clock className="w-6 h-6 text-chart-3" />
            </div>
            <div>
              <p className="text-2xl font-semibold">${pendingAmount}</p>
              <p className="text-xs text-muted-foreground">Pending</p>
            </div>
          </div>
        </div>
        <div className="bg-card border border-border rounded-xl p-5">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-chart-1/10 flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-chart-1" />
            </div>
            <div>
              <p className="text-2xl font-semibold">{payments.filter((p) => p.status === "paid").length}</p>
              <p className="text-xs text-muted-foreground">Completed</p>
            </div>
          </div>
        </div>
      </div>

      {/* Payment Methods */}
      <div className="bg-card border border-border rounded-xl p-5 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-medium">Payment Methods</h3>
          <Button variant="outline" size="sm">Add New</Button>
        </div>
        <div className="flex gap-4">
          <div className="flex-1 p-4 rounded-lg bg-secondary border-2 border-primary">
            <div className="flex items-center justify-between mb-3">
              <CreditCard className="w-6 h-6 text-primary" />
              <span className="px-2 py-0.5 rounded text-xs bg-primary/10 text-primary">Default</span>
            </div>
            <p className="font-mono text-sm mb-1">**** **** **** 4242</p>
            <p className="text-xs text-muted-foreground">Expires 12/26</p>
          </div>
          <div className="flex-1 p-4 rounded-lg bg-secondary border border-border">
            <div className="flex items-center justify-between mb-3">
              <CreditCard className="w-6 h-6 text-muted-foreground" />
            </div>
            <p className="font-mono text-sm mb-1">**** **** **** 8888</p>
            <p className="text-xs text-muted-foreground">Expires 08/25</p>
          </div>
        </div>
      </div>

      {/* Payments Table */}
      <div className="bg-card border border-border rounded-xl p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-medium">Transaction History</h3>
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export All
          </Button>
        </div>
        <DataTable data={payments} columns={paymentColumns} />
      </div>
    </DashboardLayout>
  )
}
