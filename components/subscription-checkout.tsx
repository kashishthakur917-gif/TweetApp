"use client"

import type React from "react"

import { useCallback, useState } from "react"
import { EmbeddedCheckout, EmbeddedCheckoutProvider } from "@stripe/react-stripe-js"
import { loadStripe } from "@stripe/stripe-js"
import { startCheckoutSession, sendInvoiceEmail } from "@/app/actions/stripe"
import { useSubscription } from "@/contexts/subscription-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { AlertCircle, CheckCircle2, Mail } from "lucide-react"
import type { SubscriptionPlan } from "@/lib/subscription-plans"
import { getPaymentWindowStatus } from "@/lib/payment-time-validation"

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!)

interface SubscriptionCheckoutProps {
  plan: SubscriptionPlan
  onSuccess: () => void
  onCancel: () => void
}

export function SubscriptionCheckout({ plan, onSuccess, onCancel }: SubscriptionCheckoutProps) {
  const { upgradePlan, userEmail } = useSubscription()
  const [email, setEmail] = useState(userEmail || "")
  const [showCheckout, setShowCheckout] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [paymentComplete, setPaymentComplete] = useState(false)
  const [emailSent, setEmailSent] = useState(false)

  const paymentStatus = getPaymentWindowStatus()

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || !email.includes("@")) {
      setError("Please enter a valid email address")
      return
    }

    if (!paymentStatus.isOpen) {
      setError(paymentStatus.message)
      return
    }

    setError(null)
    setShowCheckout(true)
  }

  const fetchClientSecret = useCallback(async () => {
    try {
      const clientSecret = await startCheckoutSession(plan.id, email)
      return clientSecret
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to start checkout")
      setShowCheckout(false)
      throw err
    }
  }, [plan.id, email])

  const handleComplete = async () => {
    setPaymentComplete(true)
    upgradePlan(plan.id, email)

    // Send invoice email
    try {
      await sendInvoiceEmail(plan.id, email)
      setEmailSent(true)
    } catch {
      // Email sending failed but payment succeeded
    }

    setTimeout(() => {
      onSuccess()
    }, 3000)
  }

  if (paymentComplete) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
          <CheckCircle2 className="h-8 w-8 text-green-600" />
        </div>
        <h3 className="mb-2 text-xl font-semibold text-foreground">Payment Successful!</h3>
        <p className="mb-4 text-muted-foreground">You are now subscribed to the {plan.name}.</p>
        {emailSent && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Mail className="h-4 w-4" />
            <span>Invoice sent to {email}</span>
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Payment Window Status */}
      <Alert variant={paymentStatus.isOpen ? "default" : "destructive"}>
        <AlertCircle className="h-4 w-4" />
        <AlertDescription>
          <div className="flex flex-col gap-1">
            <span>{paymentStatus.message}</span>
            <span className="text-xs">Current IST Time: {paymentStatus.currentTime}</span>
          </div>
        </AlertDescription>
      </Alert>

      {!showCheckout ? (
        <form onSubmit={handleEmailSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email Address</Label>
            <Input
              id="email"
              type="email"
              placeholder="Enter your email for invoice"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <p className="text-xs text-muted-foreground">
              Invoice and subscription details will be sent to this email.
            </p>
          </div>

          {error && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <div className="flex gap-3">
            <Button type="button" variant="outline" onClick={onCancel} className="flex-1 bg-transparent">
              Cancel
            </Button>
            <Button type="submit" className="flex-1" disabled={!paymentStatus.isOpen}>
              Continue to Payment
            </Button>
          </div>
        </form>
      ) : (
        <div className="space-y-4">
          <div className="rounded-lg border p-4">
            <EmbeddedCheckoutProvider
              stripe={stripePromise}
              options={{
                fetchClientSecret,
                onComplete: handleComplete,
              }}
            >
              <EmbeddedCheckout />
            </EmbeddedCheckoutProvider>
          </div>
          <Button variant="outline" onClick={() => setShowCheckout(false)} className="w-full">
            Back
          </Button>
        </div>
      )}
    </div>
  )
}
