"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { useAuth, type UserRole } from "@/lib/auth-context"
import {
  Car,
  LayoutDashboard,
  Users,
  ParkingSquare,
  Shield,
  BarChart3,
  Settings,
  Camera,
  ScanLine,
  ClipboardList,
  Calendar,
  CreditCard,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Ban,
} from "lucide-react"

interface NavItem {
  label: string
  href: string
  icon: React.ElementType
}

const navItems: Record<UserRole, NavItem[]> = {
  admin: [
    { label: "Dashboard", href: "/dashboard/admin", icon: LayoutDashboard },
    { label: "Manage Users", href: "/dashboard/admin/users", icon: Users },
    { label: "Parking Control", href: "/dashboard/admin/parking", icon: ParkingSquare },
    { label: "Vehicles", href: "/dashboard/admin/vehicles", icon: Car },
    { label: "Blacklist", href: "/dashboard/admin/blacklist", icon: Ban },
    { label: "Analytics", href: "/dashboard/admin/analytics", icon: BarChart3 },
    { label: "Settings", href: "/dashboard/admin/settings", icon: Settings },
  ],
  owner: [
    { label: "Dashboard", href: "/dashboard/owner", icon: LayoutDashboard },
    { label: "Guards", href: "/dashboard/owner/guards", icon: Shield },
    { label: "Parking Slots", href: "/dashboard/owner/parking", icon: ParkingSquare },
    { label: "Vehicles", href: "/dashboard/owner/vehicles", icon: Car },
    { label: "Blacklist", href: "/dashboard/owner/blacklist", icon: Ban },
  ],
  guard: [
    { label: "Live Camera", href: "/dashboard/guard", icon: Camera },
    { label: "Scan Vehicle", href: "/dashboard/guard/scan", icon: ScanLine },
    { label: "Entry/Exit Logs", href: "/dashboard/guard/logs", icon: ClipboardList },
    { label: "Vehicles", href: "/dashboard/guard/vehicles", icon: Car },
    { label: "Blacklist", href: "/dashboard/guard/blacklist", icon: Ban },
  ],
  customer: [
    { label: "Dashboard", href: "/dashboard/customer", icon: LayoutDashboard },
    { label: "Book Slot", href: "/dashboard/customer/book", icon: Calendar },
    { label: "My Bookings", href: "/dashboard/customer/bookings", icon: ClipboardList },
    { label: "Payments", href: "/dashboard/customer/payments", icon: CreditCard },
  ],
}

interface SidebarProps {
  collapsed: boolean
  onToggle: () => void
}

export function Sidebar({ collapsed, onToggle }: SidebarProps) {
  const pathname = usePathname()
  const { user, logout } = useAuth()

  if (!user) return null

  const items = navItems[user.role]

  return (
    <aside
      className={cn(
        "fixed left-0 top-0 z-40 h-screen bg-sidebar border-r border-sidebar-border transition-all duration-300 flex flex-col",
        collapsed ? "w-16" : "w-64"
      )}
    >
      {/* Logo */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-sidebar-border">
        {!collapsed && (
          <Link href={`/dashboard/${user.role}`} className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
              <Car className="w-4 h-4 text-primary" />
            </div>
            <span className="font-semibold">ParkVision</span>
          </Link>
        )}
        {collapsed && (
          <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center mx-auto">
            <Car className="w-4 h-4 text-primary" />
          </div>
        )}
        <button
          onClick={onToggle}
          className={cn(
            "w-6 h-6 rounded-md bg-secondary flex items-center justify-center hover:bg-secondary/80 transition-colors",
            collapsed && "absolute -right-3 top-5 border border-border"
          )}
        >
          {collapsed ? (
            <ChevronRight className="w-3 h-3" />
          ) : (
            <ChevronLeft className="w-3 h-3" />
          )}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto p-3">
        <ul className="space-y-1">
          {items.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200",
                    isActive
                      ? "bg-primary/10 text-primary"
                      : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground"
                  )}
                >
                  <Icon className="w-5 h-5 flex-shrink-0" />
                  {!collapsed && <span className="text-sm font-medium">{item.label}</span>}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* User Section */}
      <div className="p-3 border-t border-sidebar-border">
        {!collapsed ? (
          <div className="flex items-center gap-3 px-3 py-2 mb-2">
            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary text-sm font-medium">
              {user.name.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{user.name}</p>
              <p className="text-xs text-muted-foreground capitalize">{user.role}</p>
            </div>
          </div>
        ) : (
          <div className="flex justify-center mb-2">
            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary text-sm font-medium">
              {user.name.charAt(0)}
            </div>
          </div>
        )}
        <button
          onClick={logout}
          className={cn(
            "flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-colors",
            collapsed && "justify-center"
          )}
        >
          <LogOut className="w-5 h-5 flex-shrink-0" />
          {!collapsed && <span className="text-sm font-medium">Sign out</span>}
        </button>
      </div>
    </aside>
  )
}
