"use client"

import { useState } from "react"
import { SUBSCRIPTION_PLANS, type SubscriptionPlan } from "@/lib/subscription-plans"
import { PricingCard } from "@/components/pricing-card"
import { SubscriptionCheckout } from "@/components/subscription-checkout"
import { useSubscription } from "@/contexts/subscription-context"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Clock, Zap } from "lucide-react"
import { getPaymentWindowStatus } from "@/lib/payment-time-validation"

export function PricingSection() {
  const [selectedPlan, setSelectedPlan] = useState<SubscriptionPlan | null>(null)
  const { currentPlan, tweetsPostedThisMonth, getRemainingTweets } = useSubscription()
  const remainingTweets = getRemainingTweets()
  const paymentStatus = getPaymentWindowStatus()

  const handlePlanSelect = (plan: SubscriptionPlan) => {
    setSelectedPlan(plan)
  }

  const handleSuccess = () => {
    setSelectedPlan(null)
  }

  const handleCancel = () => {
    setSelectedPlan(null)
  }

  return (
    <div className="space-y-8">
      {/* Current Plan Status */}
      <div className="rounded-xl border bg-gradient-to-r from-primary/10 to-primary/5 p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="flex items-center gap-2 text-lg font-semibold">
              <Zap className="h-5 w-5 text-primary" />
              Your Current Plan: {currentPlan.name}
            </h3>
            <p className="text-sm text-muted-foreground">
              {remainingTweets === "unlimited"
                ? "You have unlimited tweets available"
                : `${remainingTweets} tweets remaining this month (${tweetsPostedThisMonth} used)`}
            </p>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="h-4 w-4" />
            <span>IST: {paymentStatus.currentTime}</span>
          </div>
        </div>
      </div>

      {/* Payment Window Alert */}
      <Alert variant={paymentStatus.isOpen ? "default" : "destructive"}>
        <Clock className="h-4 w-4" />
        <AlertDescription>
          <strong>Payment Window:</strong> {paymentStatus.message}
        </AlertDescription>
      </Alert>

      {/* Pricing Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {SUBSCRIPTION_PLANS.map((plan) => (
          <PricingCard key={plan.id} plan={plan} onSelect={handlePlanSelect} />
        ))}
      </div>

      {/* Checkout Dialog */}
      <Dialog open={!!selectedPlan} onOpenChange={(open) => !open && setSelectedPlan(null)}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Upgrade to {selectedPlan?.name}</DialogTitle>
            <DialogDescription>
              {selectedPlan?.tweetLimit === "unlimited"
                ? "Get unlimited tweets per month"
                : `Get up to ${selectedPlan?.tweetLimit} tweets per month`}
            </DialogDescription>
          </DialogHeader>
          {selectedPlan && (
            <SubscriptionCheckout plan={selectedPlan} onSuccess={handleSuccess} onCancel={handleCancel} />
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
