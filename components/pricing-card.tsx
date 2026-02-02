"use client"

import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { formatPrice, type SubscriptionPlan } from "@/lib/subscription-plans"
import { useSubscription } from "@/contexts/subscription-context"

interface PricingCardProps {
  plan: SubscriptionPlan
  onSelect: (plan: SubscriptionPlan) => void
}

export function PricingCard({ plan, onSelect }: PricingCardProps) {
  const { currentPlan } = useSubscription()
  const isCurrentPlan = currentPlan.id === plan.id
  const isFree = plan.priceInCents === 0

  return (
    <Card
      className={cn(
        "relative flex flex-col transition-all hover:shadow-lg",
        plan.popular && "border-primary shadow-md",
        isCurrentPlan && "border-green-500 bg-green-50/50 dark:bg-green-950/20",
      )}
    >
      {plan.popular && (
        <Badge className="absolute -top-3 left-1/2 -translate-x-1/2" variant="default">
          Most Popular
        </Badge>
      )}

      {isCurrentPlan && <Badge className="absolute -top-3 right-4 bg-green-500 hover:bg-green-600">Current Plan</Badge>}

      <CardHeader className="text-center">
        <CardTitle className="text-xl">{plan.name}</CardTitle>
        <CardDescription>{plan.description}</CardDescription>
      </CardHeader>

      <CardContent className="flex-1">
        <div className="mb-6 text-center">
          <span className="text-4xl font-bold">{isFree ? "Free" : formatPrice(plan.priceInCents)}</span>
          {!isFree && <span className="text-muted-foreground">/month</span>}
        </div>

        <div className="mb-4 rounded-lg bg-muted/50 p-3 text-center">
          <span className="text-lg font-semibold">
            {plan.tweetLimit === "unlimited" ? "Unlimited" : plan.tweetLimit}
          </span>
          <span className="text-muted-foreground"> tweets per month</span>
        </div>

        <ul className="space-y-3">
          {plan.features.map((feature, index) => (
            <li key={index} className="flex items-center gap-2">
              <Check className="h-4 w-4 shrink-0 text-green-500" />
              <span className="text-sm">{feature}</span>
            </li>
          ))}
        </ul>
      </CardContent>

      <CardFooter>
        <Button
          className="w-full"
          variant={plan.popular ? "default" : "outline"}
          disabled={isCurrentPlan || isFree}
          onClick={() => onSelect(plan)}
        >
          {isCurrentPlan ? "Current Plan" : isFree ? "Free Forever" : "Upgrade Now"}
        </Button>
      </CardFooter>
    </Card>
  )
}
