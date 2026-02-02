"use client"

import { useSubscription } from "@/contexts/subscription-context"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { AlertTriangle, Zap } from "lucide-react"
import Link from "next/link"

export function TweetLimitBanner() {
  const { currentPlan, canPostTweet, getRemainingTweets } = useSubscription()
  const remainingTweets = getRemainingTweets()
  const canPost = canPostTweet()

  if (remainingTweets === "unlimited") {
    return (
      <div className="mb-4 flex items-center gap-2 rounded-lg bg-gradient-to-r from-amber-500/10 to-yellow-500/10 px-4 py-2 text-sm">
        <Zap className="h-4 w-4 text-amber-500" />
        <span className="font-medium text-amber-700 dark:text-amber-400">Gold Member</span>
        <span className="text-muted-foreground">- Unlimited tweets</span>
      </div>
    )
  }

  if (!canPost) {
    return (
      <Alert variant="destructive" className="mb-4">
        <AlertTriangle className="h-4 w-4" />
        <AlertDescription className="flex items-center justify-between">
          <span>You&apos;ve reached your tweet limit for this month on the {currentPlan.name}.</span>
          <Button asChild size="sm" variant="outline" className="ml-4 bg-transparent">
            <Link href="/pricing">Upgrade Plan</Link>
          </Button>
        </AlertDescription>
      </Alert>
    )
  }

  if (remainingTweets <= 2) {
    return (
      <Alert className="mb-4 border-amber-500/50 bg-amber-50 dark:bg-amber-950/20">
        <AlertTriangle className="h-4 w-4 text-amber-500" />
        <AlertDescription className="flex items-center justify-between text-amber-700 dark:text-amber-400">
          <span>
            Only {remainingTweets} tweet{remainingTweets === 1 ? "" : "s"} remaining this month.
          </span>
          <Button asChild size="sm" variant="outline" className="ml-4 bg-transparent">
            <Link href="/pricing">Upgrade</Link>
          </Button>
        </AlertDescription>
      </Alert>
    )
  }

  return (
    <div className="mb-4 flex items-center justify-between rounded-lg bg-muted/50 px-4 py-2 text-sm">
      <span className="text-muted-foreground">
        <span className="font-medium text-foreground">{remainingTweets}</span> tweets remaining on {currentPlan.name}
      </span>
      {currentPlan.id !== "gold" && (
        <Button asChild size="sm" variant="ghost">
          <Link href="/pricing">Upgrade</Link>
        </Button>
      )}
    </div>
  )
}
