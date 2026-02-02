"use client"

import { useRouter } from "next/navigation"
import { useAuth } from "@/contexts/auth-context"
import { LoginForm } from "@/components/login-form"
import type { DeviceInfo } from "@/lib/device-detection"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function LoginPage() {
  const router = useRouter()
  const { loginWithDevice } = useAuth()

  const handleLoginSuccess = (email: string, deviceInfo: DeviceInfo) => {
    loginWithDevice(email, deviceInfo)
    router.push("/")
  }

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
      <div className="absolute top-4 left-4">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => router.push("/")}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Button>
      </div>

      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-primary">TweetApp</h1>
        <p className="text-muted-foreground mt-2">Secure login with device tracking</p>
      </div>

      <LoginForm onLoginSuccess={handleLoginSuccess} />

      <div className="mt-6 text-center">
        <Link href="/forgot-password" className="text-sm text-primary hover:underline">
          Forgot Password?
        </Link>
      </div>
    </div>
  )
}
