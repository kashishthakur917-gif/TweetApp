"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import {
  LogIn,
  AlertCircle,
  Loader2,
  Monitor,
  Laptop,
  Smartphone,
  Globe,
  Clock,
  Shield,
  CheckCircle2,
} from "lucide-react"
import { LoginOtpModal } from "@/components/login-otp-modal"
import {
  getDeviceInfo,
  isChromeBrowser,
  isMicrosoftBrowser,
  isMobileLoginTimeAllowed,
  type DeviceInfo,
} from "@/lib/device-detection"
import { addLoginRecord } from "@/lib/login-history"

interface LoginFormProps {
  onLoginSuccess: (email: string, deviceInfo: DeviceInfo) => void
}

export function LoginForm({ onLoginSuccess }: LoginFormProps) {
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [deviceInfo, setDeviceInfo] = useState<DeviceInfo | null>(null)
  const [showOtpModal, setShowOtpModal] = useState(false)
  const [mobileTimeStatus, setMobileTimeStatus] = useState<ReturnType<typeof isMobileLoginTimeAllowed> | null>(null)
  const [ipAddress, setIpAddress] = useState("192.168.1.1") // Demo IP

  useEffect(() => {
    // Detect device info on mount
    const info = getDeviceInfo()
    setDeviceInfo(info)

    // Check mobile time restriction
    if (info.deviceType === "mobile") {
      setMobileTimeStatus(isMobileLoginTimeAllowed())

      // Update time status every minute
      const interval = setInterval(() => {
        setMobileTimeStatus(isMobileLoginTimeAllowed())
      }, 60000)

      return () => clearInterval(interval)
    }
  }, [])

  const getDeviceIcon = () => {
    if (!deviceInfo) return <Monitor className="h-4 w-4" />
    switch (deviceInfo.deviceType) {
      case "mobile":
        return <Smartphone className="h-4 w-4" />
      case "laptop":
        return <Laptop className="h-4 w-4" />
      default:
        return <Monitor className="h-4 w-4" />
    }
  }

  const handleLogin = async () => {
    if (!email || !email.includes("@")) {
      setError("Please enter a valid email address")
      return
    }

    if (!phone || phone.length < 10) {
      setError("Please enter a valid phone number")
      return
    }

    if (!deviceInfo) {
      setError("Unable to detect device information")
      return
    }

    // Check mobile time restriction
    if (deviceInfo.deviceType === "mobile") {
      const timeCheck = isMobileLoginTimeAllowed()
      if (!timeCheck.allowed) {
        setError(timeCheck.message)
        return
      }
    }

    setError(null)
    setIsLoading(true)

    // Simulate fetching IP address
    await new Promise((resolve) => setTimeout(resolve, 500))

    const fullDeviceInfo: DeviceInfo = {
      ...deviceInfo,
      ipAddress,
    }

    // Determine authentication method based on browser
    if (isChromeBrowser(deviceInfo.browser)) {
      // Chrome requires OTP verification via email
      setIsLoading(false)
      setShowOtpModal(true)
    } else if (isMicrosoftBrowser(deviceInfo.browser)) {
      // Microsoft browser allows direct login without OTP
      await new Promise((resolve) => setTimeout(resolve, 1000))

      // Record login
      addLoginRecord({
        email,
        browser: deviceInfo.browser,
        os: deviceInfo.os,
        deviceType: deviceInfo.deviceType,
        ipAddress,
        authMethod: "direct",
        success: true,
      })

      setIsLoading(false)
      onLoginSuccess(email, fullDeviceInfo)
    } else {
      // Other browsers - direct login
      await new Promise((resolve) => setTimeout(resolve, 1000))

      addLoginRecord({
        email,
        browser: deviceInfo.browser,
        os: deviceInfo.os,
        deviceType: deviceInfo.deviceType,
        ipAddress,
        authMethod: "direct",
        success: true,
      })

      setIsLoading(false)
      onLoginSuccess(email, fullDeviceInfo)
    }
  }

  const handleOtpVerified = () => {
    if (!deviceInfo) return

    // Record successful OTP login
    addLoginRecord({
      email,
      browser: deviceInfo.browser,
      os: deviceInfo.os,
      deviceType: deviceInfo.deviceType,
      ipAddress,
      authMethod: "otp",
      success: true,
    })

    onLoginSuccess(email, { ...deviceInfo, ipAddress })
  }

  return (
    <>
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="flex items-center justify-center gap-2">
            <LogIn className="h-6 w-6 text-primary" />
            Login to TweetApp
          </CardTitle>
          <CardDescription>Enter your credentials to access your account</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Device Info Display */}
          {deviceInfo && (
            <div className="bg-muted rounded-lg p-4 space-y-3">
              <h4 className="text-sm font-medium flex items-center gap-2">
                <Shield className="h-4 w-4 text-primary" />
                Detected Device Information
              </h4>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div className="flex items-center gap-2">
                  {getDeviceIcon()}
                  <span className="text-muted-foreground">Device:</span>
                  <Badge variant="outline" className="capitalize">
                    {deviceInfo.deviceType}
                  </Badge>
                </div>
                <div className="flex items-center gap-2">
                  <Globe className="h-4 w-4" />
                  <span className="text-muted-foreground">Browser:</span>
                </div>
                <div className="col-span-2 pl-6">
                  <Badge variant="secondary">{deviceInfo.browser}</Badge>
                </div>
                <div className="col-span-2 flex items-center gap-2">
                  <Monitor className="h-4 w-4" />
                  <span className="text-muted-foreground">OS:</span>
                  <span>{deviceInfo.os}</span>
                </div>
              </div>

              {/* Auth method indicator */}
              <div className="border-t border-border pt-3 mt-3">
                {isChromeBrowser(deviceInfo.browser) ? (
                  <div className="flex items-center gap-2 text-sm text-amber-600">
                    <AlertCircle className="h-4 w-4" />
                    Chrome detected: Email OTP verification required
                  </div>
                ) : isMicrosoftBrowser(deviceInfo.browser) ? (
                  <div className="flex items-center gap-2 text-sm text-green-600">
                    <CheckCircle2 className="h-4 w-4" />
                    Microsoft browser: Direct login allowed
                  </div>
                ) : (
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Shield className="h-4 w-4" />
                    Standard authentication
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Mobile Time Restriction Warning */}
          {deviceInfo?.deviceType === "mobile" && mobileTimeStatus && (
            <Alert variant={mobileTimeStatus.allowed ? "default" : "destructive"}>
              <Clock className="h-4 w-4" />
              <AlertDescription>
                <div className="flex flex-col gap-1">
                  <span className="font-medium">Mobile Login Time Restriction</span>
                  <span>Current IST: {mobileTimeStatus.currentIST}</span>
                  <span className="text-xs">{mobileTimeStatus.message}</span>
                </div>
              </AlertDescription>
            </Alert>
          )}

          {/* Login Form */}
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isLoading}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <Input
                id="phone"
                type="tel"
                placeholder="+1 (555) 000-0000"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                disabled={isLoading}
              />
            </div>

            {error && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <Button
              onClick={handleLogin}
              disabled={isLoading || (deviceInfo?.deviceType === "mobile" && !mobileTimeStatus?.allowed)}
              className="w-full"
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <LogIn className="mr-2 h-4 w-4" />
                  Login
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      <LoginOtpModal open={showOtpModal} onOpenChange={setShowOtpModal} email={email} onVerified={handleOtpVerified} />
    </>
  )
}
