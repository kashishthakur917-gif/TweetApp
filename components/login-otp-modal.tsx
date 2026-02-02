"use client"

import { useState, useEffect } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator } from "@/components/ui/input-otp"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Mail, Loader2, CheckCircle2, AlertCircle, Chrome } from "lucide-react"

interface LoginOtpModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  email: string
  onVerified: () => void
}

export function LoginOtpModal({ open, onOpenChange, email, onVerified }: LoginOtpModalProps) {
  const [otp, setOtp] = useState("")
  const [generatedOtp, setGeneratedOtp] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [step, setStep] = useState<"sending" | "verify" | "success">("sending")

  useEffect(() => {
    if (open && step === "sending") {
      // Auto-generate and "send" OTP when modal opens
      const newOtp = Math.floor(100000 + Math.random() * 900000).toString()
      setGeneratedOtp(newOtp)

      // Simulate sending delay
      const timer = setTimeout(() => {
        setStep("verify")
      }, 1500)

      return () => clearTimeout(timer)
    }
  }, [open, step])

  const handleVerifyOtp = async () => {
    if (otp.length !== 6) {
      setError("Please enter the complete 6-digit OTP")
      return
    }

    setIsLoading(true)
    setError(null)

    await new Promise((resolve) => setTimeout(resolve, 1000))

    if (otp === generatedOtp) {
      setIsLoading(false)
      setStep("success")
      setTimeout(() => {
        onVerified()
        handleClose()
      }, 1500)
    } else {
      setIsLoading(false)
      setError("Invalid OTP. Please try again.")
    }
  }

  const handleResendOtp = () => {
    const newOtp = Math.floor(100000 + Math.random() * 900000).toString()
    setGeneratedOtp(newOtp)
    setOtp("")
    setError(null)
  }

  const handleClose = () => {
    onOpenChange(false)
    setStep("sending")
    setOtp("")
    setError(null)
    setGeneratedOtp(null)
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        {step === "sending" && (
          <div className="py-8 text-center space-y-4">
            <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
              <Loader2 className="h-6 w-6 text-primary animate-spin" />
            </div>
            <div>
              <h3 className="font-semibold text-lg">Sending Verification Code</h3>
              <p className="text-sm text-muted-foreground mt-1">Sending OTP to {email}...</p>
            </div>
          </div>
        )}

        {step === "verify" && (
          <>
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Chrome className="h-5 w-5 text-primary" />
                Chrome Browser Verification
              </DialogTitle>
              <DialogDescription>
                For security, Chrome users must verify via email OTP.
                <br />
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

              <Button onClick={handleVerifyOtp} disabled={isLoading} className="w-full">
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Verifying...
                  </>
                ) : (
                  "Verify & Login"
                )}
              </Button>

              <button
                onClick={handleResendOtp}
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
              <h3 className="font-semibold text-lg">Login Successful!</h3>
              <p className="text-sm text-muted-foreground">Welcome back to TweetApp.</p>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
