"use client"

import { useRouter } from "next/navigation"
import { Shield, Building2, UserCheck, Car } from "lucide-react"
import { useAuth, type UserRole } from "@/lib/auth-context"

const roles: { id: UserRole; title: string; description: string; icon: React.ElementType }[] = [
  {
    id: "admin",
    title: "Admin",
    description: "Full system control and management",
    icon: Shield,
  },
  {
    id: "owner",
    title: "Owner",
    description: "Manage parking operations and staff",
    icon: Building2,
  },
  {
    id: "guard",
    title: "Guard",
    description: "Monitor entries and verify vehicles",
    icon: UserCheck,
  },
  {
    id: "customer",
    title: "Customer",
    description: "Book slots and manage reservations",
    icon: Car,
  },
]

export default function RoleSelectionPage() {
  const router = useRouter()
  const { setSelectedRole } = useAuth()

  const handleRoleSelect = (role: UserRole) => {
    setSelectedRole(role)
    router.push("/login")
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-background">
      <div className="w-full max-w-4xl">
        {/* Logo & Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
              <Car className="w-7 h-7 text-primary" />
            </div>
            <h1 className="text-3xl font-semibold tracking-tight">ParkVision</h1>
          </div>
          <p className="text-muted-foreground text-lg">AI-Powered Smart Parking System</p>
        </div>

        {/* Role Selection */}
        <div className="mb-8">
          <h2 className="text-center text-xl font-medium mb-2">Select your role</h2>
          <p className="text-center text-muted-foreground text-sm">Choose how you want to access the system</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {roles.map((role) => {
            const Icon = role.icon
            return (
              <button
                key={role.id}
                onClick={() => handleRoleSelect(role.id)}
                className="group relative flex flex-col items-center p-6 rounded-xl bg-card border border-border hover:border-primary/50 hover:bg-card/80 transition-all duration-200 hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-1"
              >
                <div className="w-14 h-14 rounded-xl bg-secondary flex items-center justify-center mb-4 group-hover:bg-primary/10 transition-colors">
                  <Icon className="w-7 h-7 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
                <h3 className="font-medium text-lg mb-1">{role.title}</h3>
                <p className="text-muted-foreground text-sm text-center">{role.description}</p>
                <div className="mt-4 px-4 py-2 rounded-lg bg-secondary text-sm font-medium group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  Continue
                </div>
              </button>
            )
          })}
        </div>

        {/* Footer */}
        <p className="text-center text-muted-foreground text-xs mt-12">
          Secure access with role-based permissions
        </p>
      </div>
    </div>
  )
}
