"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator } from "@/components/ui/input-otp"
import { useAuth } from "@/contexts/auth-context"
import { Mail, Loader2, CheckCircle2, AlertCircle } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"

interface OtpVerificationModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onVerified: () => void
}

type Step = "email" | "otp" | "success"

export function OtpVerificationModal({ open, onOpenChange, onVerified }: OtpVerificationModalProps) {
  const [step, setStep] = useState<Step>("email")
  const [email, setEmail] = useState("")
  const [otp, setOtp] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const { generateOtp, verifyOtp, generatedOtp } = useAuth()

  const handleSendOtp = async () => {
    if (!email || !email.includes("@")) {
      setError("Please enter a valid email address")
      return
    }

    setIsLoading(true)
    setError(null)

    // Simulate sending OTP (in production, this would be an API call)
    await new Promise((resolve) => setTimeout(resolve, 1500))
    generateOtp(email)
    setIsLoading(false)
    setStep("otp")
  }

  const handleVerifyOtp = async () => {
    if (otp.length !== 6) {
      setError("Please enter the complete 6-digit OTP")
      return
    }

    setIsLoading(true)
    setError(null)

    // Simulate OTP verification
    await new Promise((resolve) => setTimeout(resolve, 1000))

    if (verifyOtp(otp)) {
      setIsLoading(false)
      setStep("success")
      setTimeout(() => {
        onVerified()
        onOpenChange(false)
        // Reset state for next time
        setStep("email")
        setEmail("")
        setOtp("")
      }, 1500)
    } else {
      setIsLoading(false)
      setError("Invalid OTP. Please try again.")
    }
  }

  const handleClose = () => {
    onOpenChange(false)
    // Reset state
    setStep("email")
    setEmail("")
    setOtp("")
    setError(null)
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        {step === "email" && (
          <>
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Mail className="h-5 w-5 text-primary" />
                Verify Your Email
              </DialogTitle>
              <DialogDescription>
                Enter your email address to receive a one-time password for audio tweet verification.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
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
              {error && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}
              <Button onClick={handleSendOtp} disabled={isLoading} className="w-full">
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Sending OTP...
                  </>
                ) : (
                  "Send OTP"
                )}
              </Button>
            </div>
          </>
        )}

        {step === "otp" && (
          <>
            <DialogHeader>
              <DialogTitle>Enter Verification Code</DialogTitle>
              <DialogDescription>
                We&apos;ve sent a 6-digit code to <span className="font-medium">{email}</span>
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              {/* Display OTP for demo purposes */}
              <Alert>
                <Mail className="h-4 w-4" />
                <AlertDescription>
                  Demo OTP: <span className="font-mono font-bold">{generatedOtp}</span>
                </AlertDescription>
              </Alert>

              <div className="flex justify-center">
                <InputOTP maxLength={6} value={otp} onChange={setOtp} disabled={isLoading}>
                  <InputOTPGroup>
                    <InputOTPSlot index={0} />
                    <InputOTPSlot index={1} />
                    <InputOTPSlot index={2} />
                  </InputOTPGroup>
                  <InputOTPSeparator />
                  <InputOTPGroup>
                    <InputOTPSlot index={3} />
                    <InputOTPSlot index={4} />
                    <InputOTPSlot index={5} />
                  </InputOTPGroup>
                </InputOTP>
              </div>

              {error && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <div className="flex gap-2">
                <Button variant="outline" onClick={() => setStep("email")} disabled={isLoading} className="flex-1">
                  Back
                </Button>
                <Button onClick={handleVerifyOtp} disabled={isLoading} className="flex-1">
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Verifying...
                    </>
                  ) : (
                    "Verify"
                  )}
                </Button>
              </div>

              <button
                onClick={handleSendOtp}
                className="text-sm text-muted-foreground hover:text-primary text-center w-full"
                disabled={isLoading}
              >
                Didn&apos;t receive the code? Resend
              </button>
            </div>
          </>
        )}

        {step === "success" && (
          <div className="py-8 text-center space-y-4">
            <div className="mx-auto w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
              <CheckCircle2 className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <h3 className="font-semibold text-lg">Verification Successful!</h3>
              <p className="text-sm text-muted-foreground">You can now upload your audio tweet.</p>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
