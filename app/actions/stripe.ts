"use server"

import { stripe } from "@/lib/stripe"
import { SUBSCRIPTION_PLANS, formatPrice } from "@/lib/subscription-plans"
import { isPaymentTimeAllowed } from "@/lib/payment-time-validation"

export async function startCheckoutSession(planId: string, userEmail: string) {
  // Validate payment time window
  if (!isPaymentTimeAllowed()) {
    throw new Error("Payment window is closed. Payments are only accepted between 10:00 AM and 11:00 AM IST.")
  }

  const plan = SUBSCRIPTION_PLANS.find((p) => p.id === planId)
  if (!plan) {
    throw new Error(`Plan with id "${planId}" not found`)
  }

  if (plan.id === "free") {
    throw new Error("Free plan does not require payment")
  }

  // Create Checkout Session
  const session = await stripe.checkout.sessions.create({
    ui_mode: "embedded",
    redirect_on_completion: "never",
    customer_email: userEmail,
    line_items: [
      {
        price_data: {
          currency: plan.currency,
          product_data: {
            name: plan.name,
            description: `${plan.description} - ${plan.tweetLimit === "unlimited" ? "Unlimited" : plan.tweetLimit} tweets per month`,
          },
          unit_amount: plan.priceInCents,
          recurring: {
            interval: "month",
          },
        },
        quantity: 1,
      },
    ],
    mode: "subscription",
    metadata: {
      planId: plan.id,
      userEmail: userEmail,
    },
  })

  return session.client_secret
}

export async function sendInvoiceEmail(planId: string, userEmail: string) {
  const plan = SUBSCRIPTION_PLANS.find((p) => p.id === planId)
  if (!plan) return

  // In a production environment, you would use a service like SendGrid, Resend, or AWS SES
  // For demo purposes, we'll simulate the email sending
  const invoiceDetails = {
    to: userEmail,
    subject: `Invoice for ${plan.name} Subscription`,
    planName: plan.name,
    amount: formatPrice(plan.priceInCents),
    date: new Date().toLocaleDateString(),
    features: plan.features,
  }

  console.log("Sending invoice email:", invoiceDetails)

  // Simulate email sending delay
  await new Promise((resolve) => setTimeout(resolve, 500))

  return invoiceDetails
}
