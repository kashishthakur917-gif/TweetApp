"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import type { SubscriptionPlan } from "@/lib/subscription-plans"
import { SUBSCRIPTION_PLANS } from "@/lib/subscription-plans"

interface SubscriptionState {
  currentPlan: SubscriptionPlan
  tweetsPostedThisMonth: number
  subscriptionDate: string | null
  userEmail: string | null
}

interface SubscriptionContextType extends SubscriptionState {
  canPostTweet: () => boolean
  getRemainingTweets: () => number | "unlimited"
  incrementTweetCount: () => void
  upgradePlan: (planId: string, email: string) => void
  setUserEmail: (email: string) => void
}

const SubscriptionContext = createContext<SubscriptionContextType | null>(null)

const STORAGE_KEY = "tweet-subscription-state"

export function SubscriptionProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<SubscriptionState>({
    currentPlan: SUBSCRIPTION_PLANS[0], // Free plan
    tweetsPostedThisMonth: 0,
    subscriptionDate: null,
    userEmail: null,
  })

  // Load state from localStorage
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      try {
        const parsed = JSON.parse(stored)
        const plan = SUBSCRIPTION_PLANS.find((p) => p.id === parsed.planId) || SUBSCRIPTION_PLANS[0]

        // Check if we need to reset monthly tweet count
        const lastReset = parsed.lastMonthReset ? new Date(parsed.lastMonthReset) : null
        const now = new Date()
        const shouldReset =
          !lastReset || lastReset.getMonth() !== now.getMonth() || lastReset.getFullYear() !== now.getFullYear()

        setState({
          currentPlan: plan,
          tweetsPostedThisMonth: shouldReset ? 0 : parsed.tweetsPostedThisMonth || 0,
          subscriptionDate: parsed.subscriptionDate || null,
          userEmail: parsed.userEmail || null,
        })

        // Update lastMonthReset if we reset
        if (shouldReset) {
          localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify({
              ...parsed,
              tweetsPostedThisMonth: 0,
              lastMonthReset: now.toISOString(),
            }),
          )
        }
      } catch {
        // Invalid stored data, use defaults
      }
    }
  }, [])

  // Save state to localStorage
  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        planId: state.currentPlan.id,
        tweetsPostedThisMonth: state.tweetsPostedThisMonth,
        subscriptionDate: state.subscriptionDate,
        userEmail: state.userEmail,
        lastMonthReset: new Date().toISOString(),
      }),
    )
  }, [state])

  const canPostTweet = () => {
    if (state.currentPlan.tweetLimit === "unlimited") return true
    return state.tweetsPostedThisMonth < state.currentPlan.tweetLimit
  }

  const getRemainingTweets = () => {
    if (state.currentPlan.tweetLimit === "unlimited") return "unlimited"
    return Math.max(0, state.currentPlan.tweetLimit - state.tweetsPostedThisMonth)
  }

  const incrementTweetCount = () => {
    setState((prev) => ({
      ...prev,
      tweetsPostedThisMonth: prev.tweetsPostedThisMonth + 1,
    }))
  }

  const upgradePlan = (planId: string, email: string) => {
    const plan = SUBSCRIPTION_PLANS.find((p) => p.id === planId)
    if (plan) {
      setState((prev) => ({
        ...prev,
        currentPlan: plan,
        subscriptionDate: new Date().toISOString(),
        userEmail: email,
      }))
    }
  }

  const setUserEmail = (email: string) => {
    setState((prev) => ({
      ...prev,
      userEmail: email,
    }))
  }

  return (
    <SubscriptionContext.Provider
      value={{
        ...state,
        canPostTweet,
        getRemainingTweets,
        incrementTweetCount,
        upgradePlan,
        setUserEmail,
      }}
    >
      {children}
    </SubscriptionContext.Provider>
  )
}

export function useSubscription() {
  const context = useContext(SubscriptionContext)
  if (!context) {
    throw new Error("useSubscription must be used within a SubscriptionProvider")
  }
  return context
}
