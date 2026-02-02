"use client"

import { createContext, useContext, useState, type ReactNode } from "react"
import type { DeviceInfo } from "@/lib/device-detection"

interface User {
  email: string
  phone?: string
  isVerified: boolean
  deviceInfo?: DeviceInfo
}

interface AuthContextType {
  user: User | null
  isAuthenticated: boolean
  login: (email: string) => void
  loginWithDevice: (email: string, deviceInfo: DeviceInfo) => void
  verifyOtp: (otp: string) => boolean
  logout: () => void
  pendingEmail: string | null
  generatedOtp: string | null
  generateOtp: (email: string) => string
}

const AuthContext = createContext<AuthContextType | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [pendingEmail, setPendingEmail] = useState<string | null>(null)
  const [generatedOtp, setGeneratedOtp] = useState<string | null>(null)

  const generateOtp = (email: string): string => {
    const otp = Math.floor(100000 + Math.random() * 900000).toString()
    setPendingEmail(email)
    setGeneratedOtp(otp)
    return otp
  }

  const login = (email: string) => {
    setPendingEmail(email)
  }

  const loginWithDevice = (email: string, deviceInfo: DeviceInfo) => {
    setUser({ email, isVerified: true, deviceInfo })
    setPendingEmail(null)
    setGeneratedOtp(null)
  }

  const verifyOtp = (otp: string): boolean => {
    if (otp === generatedOtp && pendingEmail) {
      setUser({ email: pendingEmail, isVerified: true })
      setPendingEmail(null)
      setGeneratedOtp(null)
      return true
    }
    return false
  }

  const logout = () => {
    setUser(null)
    setPendingEmail(null)
    setGeneratedOtp(null)
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user?.isVerified,
        login,
        loginWithDevice,
        verifyOtp,
        logout,
        pendingEmail,
        generatedOtp,
        generateOtp,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider")
  }
  return context
}
