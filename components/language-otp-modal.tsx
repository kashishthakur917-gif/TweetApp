"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator } from "@/components/ui/input-otp"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Mail, Phone, Loader2, CheckCircle2, AlertCircle, Globe } from "lucide-react"
import { type Language, languages } from "@/lib/translations"
import { useLanguage } from "@/contexts/language-context"

interface LanguageOtpModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  targetLanguage: Language
  onVerified: () => void
}

type Step = "input" | "otp" | "success"

export function LanguageOtpModal({ open, onOpenChange, targetLanguage, onVerified }: LanguageOtpModalProps) {
  const { t } = useLanguage()
  const [step, setStep] = useState<Step>("input")
  const [inputValue, setInputValue] = useState("")
  const [otp, setOtp] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [generatedOtp, setGeneratedOtp] = useState<string | null>(null)

  const languageInfo = languages.find((l) => l.code === targetLanguage)
  const isFrench = targetLanguage === "fr"
  const verificationMethod = languageInfo?.verificationMethod || "phone"

  const handleSendOtp = async () => {
    if (isFrench) {
      if (!inputValue || !inputValue.includes("@")) {
        setError("Please enter a valid email address")
        return
      }
    } else {
      if (!inputValue || inputValue.length < 10) {
        setError("Please enter a valid phone number")
        return
      }
    }

    setIsLoading(true)
    setError(null)

    // Generate a 6-digit OTP
    const newOtp = Math.floor(100000 + Math.random() * 900000).toString()
    setGeneratedOtp(newOtp)

    // Simulate sending OTP
    await new Promise((resolve) => setTimeout(resolve, 1500))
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

    if (otp === generatedOtp) {
      setIsLoading(false)
      setStep("success")
      setTimeout(() => {
        onVerified()
        handleClose()
      }, 1500)
    } else {
      setIsLoading(false)
      setError(t("otp.invalid"))
    }
  }

  const handleClose = () => {
    onOpenChange(false)
    // Reset state
    setStep("input")
    setInputValue("")
    setOtp("")
    setError(null)
    setGeneratedOtp(null)
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        {step === "input" && (
          <>
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                {isFrench ? <Mail className="h-5 w-5 text-primary" /> : <Phone className="h-5 w-5 text-primary" />}
                {t("language.verificationRequired")}
              </DialogTitle>
              <DialogDescription>
                {isFrench ? t("language.frenchEmailVerify") : t("language.phoneVerify")}
                {" - "}
                {languageInfo?.nativeName} {languageInfo?.flag}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="verification-input">
                  {isFrench ? t("forgotPassword.email") : t("forgotPassword.phone")}
                </Label>
                <Input
                  id="verification-input"
                  type={isFrench ? "email" : "tel"}
                  placeholder={isFrench ? t("forgotPassword.emailPlaceholder") : t("forgotPassword.phonePlaceholder")}
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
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
                    {t("otp.sending")}
                  </>
                ) : (
                  t("otp.sendOtp")
                )}
              </Button>
            </div>
          </>
        )}

        {step === "otp" && (
          <>
            <DialogHeader>
              <DialogTitle>{t("otp.title")}</DialogTitle>
              <DialogDescription>
                {t("otp.sentTo")} <span className="font-medium">{inputValue}</span>
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              {/* Display OTP for demo purposes */}
              <Alert>
                {isFrench ? <Mail className="h-4 w-4" /> : <Phone className="h-4 w-4" />}
                <AlertDescription>
                  {t("otp.demoCode")}: <span className="font-mono font-bold">{generatedOtp}</span>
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
                <Button variant="outline" onClick={() => setStep("input")} disabled={isLoading} className="flex-1">
                  {t("common.back")}
                </Button>
                <Button onClick={handleVerifyOtp} disabled={isLoading} className="flex-1">
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      {t("otp.verifying")}
                    </>
                  ) : (
                    t("common.verify")
                  )}
                </Button>
              </div>

              <button
                onClick={handleSendOtp}
                className="text-sm text-muted-foreground hover:text-primary text-center w-full"
                disabled={isLoading}
              >
                {t("otp.resendPrompt")}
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
              <h3 className="font-semibold text-lg">{t("language.switchSuccess")}</h3>
              <p className="text-sm text-muted-foreground flex items-center justify-center gap-2 mt-2">
                <Globe className="h-4 w-4" />
                {languageInfo?.nativeName} {languageInfo?.flag}
              </p>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
