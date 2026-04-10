"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { DataTable } from "@/components/dashboard/data-table"
import { mockEntryLogs, type EntryLog } from "@/lib/mock-data"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, ArrowUpRight, ArrowDownLeft, Download } from "lucide-react"

export default function GuardLogsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [filterAction, setFilterAction] = useState<"all" | "entry" | "exit">("all")

  const filteredLogs = mockEntryLogs.filter((log) => {
    const matchesSearch = log.vehiclePlate.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesAction = filterAction === "all" || log.action === filterAction
    return matchesSearch && matchesAction
  })

  const logColumns = [
    {
      key: "vehiclePlate",
      header: "Vehicle",
      render: (log: EntryLog) => (
        <span className="font-mono font-medium">{log.vehiclePlate}</span>
      ),
    },
    {
      key: "action",
      header: "Action",
      render: (log: EntryLog) => (
        <div className="flex items-center gap-2">
          {log.action === "entry" ? (
            <ArrowDownLeft className="w-4 h-4 text-chart-1" />
          ) : (
            <ArrowUpRight className="w-4 h-4 text-chart-3" />
          )}
          <span className={log.action === "entry" ? "text-chart-1" : "text-chart-3"}>
            {log.action.charAt(0).toUpperCase() + log.action.slice(1)}
          </span>
        </div>
      ),
    },
    { key: "timestamp", header: "Time" },
    {
      key: "slotNumber",
      header: "Slot",
      render: (log: EntryLog) => log.slotNumber || "-",
    },
    {
      key: "status",
      header: "Status",
      render: (log: EntryLog) => (
        <span className={`px-2 py-0.5 rounded-md text-xs font-medium ${
          log.status === "authorized" 
            ? "bg-chart-1/10 text-chart-1" 
            : log.status === "unauthorized"
            ? "bg-destructive/10 text-destructive"
            : "bg-chart-3/10 text-chart-3"
        }`}>
          {log.status.charAt(0).toUpperCase() + log.status.slice(1)}
        </span>
      ),
    },
    { key: "guardName", header: "Processed By" },
  ]

  const entriesCount = mockEntryLogs.filter((l) => l.action === "entry").length
  const exitsCount = mockEntryLogs.filter((l) => l.action === "exit").length

  return (
    <DashboardLayout title="Entry/Exit Logs" subtitle="View vehicle movement history" requiredRole="guard">
      {/* Header Actions */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search by plate number..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 bg-card border-border"
          />
        </div>
        <div className="flex gap-2">
          <Button
            variant={filterAction === "all" ? "default" : "outline"}
            size="sm"
            onClick={() => setFilterAction("all")}
          >
            All
          </Button>
          <Button
            variant={filterAction === "entry" ? "default" : "outline"}
            size="sm"
            onClick={() => setFilterAction("entry")}
          >
            <ArrowDownLeft className="w-4 h-4 mr-1" />
            Entry
          </Button>
          <Button
            variant={filterAction === "exit" ? "default" : "outline"}
            size="sm"
            onClick={() => setFilterAction("exit")}
          >
            <ArrowUpRight className="w-4 h-4 mr-1" />
            Exit
          </Button>
        </div>
        <Button variant="outline">
          <Download className="w-4 h-4 mr-2" />
          Export
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-card border border-border rounded-xl p-4">
          <p className="text-2xl font-semibold">{mockEntryLogs.length}</p>
          <p className="text-xs text-muted-foreground">Total Logs</p>
        </div>
        <div className="bg-card border border-border rounded-xl p-4">
          <div className="flex items-center gap-2">
            <ArrowDownLeft className="w-5 h-5 text-chart-1" />
            <p className="text-2xl font-semibold">{entriesCount}</p>
          </div>
          <p className="text-xs text-muted-foreground">Entries</p>
        </div>
        <div className="bg-card border border-border rounded-xl p-4">
          <div className="flex items-center gap-2">
            <ArrowUpRight className="w-5 h-5 text-chart-3" />
            <p className="text-2xl font-semibold">{exitsCount}</p>
          </div>
          <p className="text-xs text-muted-foreground">Exits</p>
        </div>
      </div>

      {/* Logs Table */}
      <div className="bg-card border border-border rounded-xl p-5">
        <DataTable data={filteredLogs} columns={logColumns} />
      </div>
    </DashboardLayout>
  )
}
