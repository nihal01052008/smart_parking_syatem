"use client"

import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Settings, Bell, Shield, Database, Palette } from "lucide-react"

export default function AdminSettingsPage() {
  return (
    <DashboardLayout title="Settings" subtitle="System configuration and preferences" requiredRole="admin">
      <div className="max-w-3xl space-y-6">
        {/* General Settings */}
        <div className="bg-card border border-border rounded-xl p-5">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <Settings className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h3 className="font-medium">General Settings</h3>
              <p className="text-sm text-muted-foreground">Basic system configuration</p>
            </div>
          </div>
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">System Name</label>
                <Input defaultValue="ParkVision" className="bg-secondary border-border" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Contact Email</label>
                <Input defaultValue="admin@parkvision.io" className="bg-secondary border-border" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Timezone</label>
              <select className="w-full h-10 px-3 rounded-md bg-secondary border border-border text-sm">
                <option>UTC-5 (Eastern Time)</option>
                <option>UTC-6 (Central Time)</option>
                <option>UTC-7 (Mountain Time)</option>
                <option>UTC-8 (Pacific Time)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Notifications */}
        <div className="bg-card border border-border rounded-xl p-5">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
              <Bell className="w-5 h-5 text-accent" />
            </div>
            <div>
              <h3 className="font-medium">Notifications</h3>
              <p className="text-sm text-muted-foreground">Configure alert preferences</p>
            </div>
          </div>
          <div className="space-y-3">
            {[
              { label: "Email notifications for new entries", defaultChecked: true },
              { label: "Alert on blacklisted vehicle detection", defaultChecked: true },
              { label: "Daily summary reports", defaultChecked: false },
              { label: "Weekly analytics digest", defaultChecked: true },
            ].map((item) => (
              <label key={item.label} className="flex items-center justify-between p-3 rounded-lg bg-secondary cursor-pointer">
                <span className="text-sm">{item.label}</span>
                <input type="checkbox" defaultChecked={item.defaultChecked} className="rounded border-border" />
              </label>
            ))}
          </div>
        </div>

        {/* Security */}
        <div className="bg-card border border-border rounded-xl p-5">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-chart-1/10 flex items-center justify-center">
              <Shield className="w-5 h-5 text-chart-1" />
            </div>
            <div>
              <h3 className="font-medium">Security</h3>
              <p className="text-sm text-muted-foreground">Access and authentication settings</p>
            </div>
          </div>
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Session Timeout (minutes)</label>
              <Input type="number" defaultValue="30" className="bg-secondary border-border" />
            </div>
            <label className="flex items-center justify-between p-3 rounded-lg bg-secondary cursor-pointer">
              <span className="text-sm">Require two-factor authentication</span>
              <input type="checkbox" className="rounded border-border" />
            </label>
          </div>
        </div>

        {/* System */}
        <div className="bg-card border border-border rounded-xl p-5">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-chart-3/10 flex items-center justify-center">
              <Database className="w-5 h-5 text-chart-3" />
            </div>
            <div>
              <h3 className="font-medium">System</h3>
              <p className="text-sm text-muted-foreground">Database and maintenance</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button variant="outline">Export Data</Button>
            <Button variant="outline">Backup Database</Button>
            <Button variant="outline" className="text-destructive border-destructive/20 hover:bg-destructive/10">
              Clear Logs
            </Button>
          </div>
        </div>

        {/* Appearance */}
        <div className="bg-card border border-border rounded-xl p-5">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-chart-4/10 flex items-center justify-center">
              <Palette className="w-5 h-5 text-chart-4" />
            </div>
            <div>
              <h3 className="font-medium">Appearance</h3>
              <p className="text-sm text-muted-foreground">Customize the look and feel</p>
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Theme</label>
            <div className="flex gap-3">
              <button className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium">
                Dark
              </button>
              <button className="px-4 py-2 rounded-lg bg-secondary text-foreground text-sm font-medium">
                Light
              </button>
              <button className="px-4 py-2 rounded-lg bg-secondary text-foreground text-sm font-medium">
                System
              </button>
            </div>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end">
          <Button>Save Changes</Button>
        </div>
      </div>
    </DashboardLayout>
  )
}
