"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Mail, Phone, KeyRound, AlertTriangle, CheckCircle2, RefreshCw, Copy, ArrowLeft } from "lucide-react"
import Link from "next/link"
import {
  generatePassword,
  canRequestPasswordReset,
  recordPasswordResetRequest,
  isValidEmail,
  isValidPhone,
} from "@/lib/password-generator"

type ResetMethod = "email" | "phone"

export function ForgotPasswordForm() {
  const [method, setMethod] = useState<ResetMethod>("email")
  const [identifier, setIdentifier] = useState("")
  const [generatedPassword, setGeneratedPassword] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [warning, setWarning] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [copied, setCopied] = useState(false)

  const validateInput = (): boolean => {
    if (!identifier.trim()) {
      setError(`Please enter your ${method === "email" ? "email address" : "phone number"}`)
      return false
    }

    if (method === "email" && !isValidEmail(identifier)) {
      setError("Please enter a valid email address")
      return false
    }

    if (method === "phone" && !isValidPhone(identifier)) {
      setError("Please enter a valid phone number")
      return false
    }

    return true
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setWarning(null)
    setSuccess(false)
    setGeneratedPassword(null)

    if (!validateInput()) {
      return
    }

    // Check if user can request a password reset today
    if (!canRequestPasswordReset(identifier)) {
      setWarning("You can use this option only one time per day.")
      return
    }

    setIsLoading(true)

    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 1500))

    // Generate new password using only letters
    const newPassword = generatePassword(12)
    setGeneratedPassword(newPassword)

    // Record the reset request
    recordPasswordResetRequest(identifier)

    setSuccess(true)
    setIsLoading(false)
  }

  const handleRegeneratePassword = () => {
    const newPassword = generatePassword(12)
    setGeneratedPassword(newPassword)
    setCopied(false)
  }

  const handleCopyPassword = async () => {
    if (generatedPassword) {
      await navigator.clipboard.writeText(generatedPassword)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const handleReset = () => {
    setIdentifier("")
    setGeneratedPassword(null)
    setError(null)
    setWarning(null)
    setSuccess(false)
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-muted/30">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1">
          <div className="flex items-center gap-2">
            <Link
              href="/"
              className="p-2 -ml-2 rounded-full hover:bg-muted transition-colors"
              aria-label="Go back to home"
            >
              <ArrowLeft className="h-5 w-5" />
            </Link>
            <div>
              <CardTitle className="text-2xl font-bold">Forgot Password</CardTitle>
              <CardDescription>Reset your password using your email or phone number</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {warning && (
            <Alert variant="destructive" className="mb-4">
              <AlertTriangle className="h-4 w-4" />
              <AlertTitle>Limit Reached</AlertTitle>
              <AlertDescription>{warning}</AlertDescription>
            </Alert>
          )}

          {error && (
            <Alert variant="destructive" className="mb-4">
              <AlertTriangle className="h-4 w-4" />
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {success && generatedPassword ? (
            <div className="space-y-4">
              <Alert className="border-green-500 bg-green-50 dark:bg-green-950/20">
                <CheckCircle2 className="h-4 w-4 text-green-600" />
                <AlertTitle className="text-green-600">Password Reset Successful</AlertTitle>
                <AlertDescription className="text-green-700 dark:text-green-400">
                  Your new password has been generated. Please save it securely.
                </AlertDescription>
              </Alert>

              <div className="space-y-2">
                <Label>Your New Password</Label>
                <div className="flex gap-2">
                  <div className="flex-1 relative">
                    <Input value={generatedPassword} readOnly className="font-mono text-lg pr-10 bg-muted" />
                    <KeyRound className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  </div>
                  <Button variant="outline" size="icon" onClick={handleCopyPassword} title="Copy password">
                    {copied ? <CheckCircle2 className="h-4 w-4 text-green-600" /> : <Copy className="h-4 w-4" />}
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={handleRegeneratePassword}
                    title="Generate new password"
                  >
                    <RefreshCw className="h-4 w-4" />
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground">
                  Password contains only uppercase and lowercase letters for simplicity.
                </p>
              </div>

              <div className="bg-muted rounded-lg p-4 space-y-2">
                <p className="text-sm font-medium">Password sent to:</p>
                <p className="text-sm text-muted-foreground flex items-center gap-2">
                  {method === "email" ? <Mail className="h-4 w-4" /> : <Phone className="h-4 w-4" />}
                  {identifier}
                </p>
              </div>

              <div className="flex gap-2">
                <Button variant="outline" onClick={handleReset} className="flex-1 bg-transparent">
                  Reset Another Account
                </Button>
                <Button asChild className="flex-1">
                  <Link href="/">Back to Home</Link>
                </Button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <Tabs value={method} onValueChange={(v) => setMethod(v as ResetMethod)}>
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="email" className="flex items-center gap-2">
                    <Mail className="h-4 w-4" />
                    Email
                  </TabsTrigger>
                  <TabsTrigger value="phone" className="flex items-center gap-2">
                    <Phone className="h-4 w-4" />
                    Phone
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="email" className="mt-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <div className="relative">
                      <Input
                        id="email"
                        type="email"
                        placeholder="Enter your registered email"
                        value={identifier}
                        onChange={(e) => {
                          setIdentifier(e.target.value)
                          setError(null)
                          setWarning(null)
                        }}
                        className="pl-10"
                      />
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="phone" className="mt-4">
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <div className="relative">
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="Enter your registered phone"
                        value={identifier}
                        onChange={(e) => {
                          setIdentifier(e.target.value)
                          setError(null)
                          setWarning(null)
                        }}
                        className="pl-10"
                      />
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    </div>
                  </div>
                </TabsContent>
              </Tabs>

              <div className="bg-muted/50 rounded-lg p-3 text-sm text-muted-foreground">
                <p className="flex items-start gap-2">
                  <AlertTriangle className="h-4 w-4 mt-0.5 shrink-0" />
                  <span>
                    You can only request a password reset once per day. Make sure to save your new password securely.
                  </span>
                </p>
              </div>

              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                    Generating Password...
                  </>
                ) : (
                  <>
                    <KeyRound className="h-4 w-4 mr-2" />
                    Reset Password
                  </>
                )}
              </Button>

              <p className="text-center text-sm text-muted-foreground">
                Remember your password?{" "}
                <Link href="/" className="text-primary hover:underline">
                  Go back to home
                </Link>
              </p>
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
