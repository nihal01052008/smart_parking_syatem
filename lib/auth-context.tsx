"use client"

import { createContext, useContext, useState, useCallback, type ReactNode } from "react"

export type UserRole = "admin" | "owner" | "guard" | "customer"

interface User {
  id: string
  name: string
  email: string
  role: UserRole
  avatar?: string
}

interface AuthContextType {
  user: User | null
  selectedRole: UserRole | null
  setSelectedRole: (role: UserRole | null) => void
  login: (email: string, password: string) => Promise<boolean>
  logout: () => void
  isAuthenticated: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

// Mock users for demonstration
const mockUsers: Record<UserRole, User> = {
  admin: {
    id: "1",
    name: "Alex Thompson",
    email: "admin@parkvision.io",
    role: "admin",
  },
  owner: {
    id: "2",
    name: "Sarah Mitchell",
    email: "owner@parkvision.io",
    role: "owner",
  },
  guard: {
    id: "3",
    name: "Mike Johnson",
    email: "guard@parkvision.io",
    role: "guard",
  },
  customer: {
    id: "4",
    name: "Emily Davis",
    email: "customer@parkvision.io",
    role: "customer",
  },
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null)

  const login = useCallback(
    async (email: string, _password: string): Promise<boolean> => {
      // Mock login - in production, this would validate credentials
      await new Promise((resolve) => setTimeout(resolve, 800))
      
      if (selectedRole && email) {
        setUser(mockUsers[selectedRole])
        return true
      }
      return false
    },
    [selectedRole]
  )

  const logout = useCallback(() => {
    setUser(null)
    setSelectedRole(null)
  }, [])

  return (
    <AuthContext.Provider
      value={{
        user,
        selectedRole,
        setSelectedRole,
        login,
        logout,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
