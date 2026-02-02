export interface SubscriptionPlan {
  id: string
  name: string
  description: string
  priceInCents: number
  currency: string
  tweetLimit: number | "unlimited"
  features: string[]
  popular?: boolean
}

// Source of truth for all subscription plans
// Prices are in Euro cents
export const SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  {
    id: "free",
    name: "Free Plan",
    description: "Get started with basic tweeting",
    priceInCents: 0,
    currency: "eur",
    tweetLimit: 1,
    features: ["1 tweet per month", "Basic profile", "View all tweets"],
  },
  {
    id: "bronze",
    name: "Bronze Plan",
    description: "Perfect for casual users",
    priceInCents: 10000, // €100
    currency: "eur",
    tweetLimit: 3,
    features: ["3 tweets per month", "Basic profile", "View all tweets", "Email support"],
  },
  {
    id: "silver",
    name: "Silver Plan",
    description: "Great for active users",
    priceInCents: 30000, // €300
    currency: "eur",
    tweetLimit: 5,
    popular: true,
    features: ["5 tweets per month", "Enhanced profile", "Priority support", "Audio tweets"],
  },
  {
    id: "gold",
    name: "Gold Plan",
    description: "Unlimited power for professionals",
    priceInCents: 100000, // €1000
    currency: "eur",
    tweetLimit: "unlimited",
    features: [
      "Unlimited tweets",
      "Premium profile badge",
      "24/7 Priority support",
      "Audio tweets",
      "Analytics dashboard",
    ],
  },
]

export function getPlanById(planId: string): SubscriptionPlan | undefined {
  return SUBSCRIPTION_PLANS.find((plan) => plan.id === planId)
}

export function formatPrice(priceInCents: number): string {
  return new Intl.NumberFormat("en-EU", {
    style: "currency",
    currency: "EUR",
  }).format(priceInCents / 100)
}
