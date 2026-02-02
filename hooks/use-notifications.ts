"use client"

import { useCallback, useEffect, useState } from "react"

const NOTIFICATION_KEY = "tweet-notifications-enabled"
const KEYWORDS = ["cricket", "science"]

export function useNotifications() {
  const [isEnabled, setIsEnabled] = useState(false)
  const [permission, setPermission] = useState<NotificationPermission>("default")

  // Load saved preference on mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem(NOTIFICATION_KEY)
      setIsEnabled(saved === "true")
      setPermission(Notification.permission)
    }
  }, [])

  // Request permission and toggle notifications
  const toggleNotifications = useCallback(async () => {
    if (!("Notification" in window)) {
      alert("This browser does not support notifications")
      return
    }

    if (!isEnabled) {
      // Enabling notifications - request permission if needed
      if (Notification.permission === "default") {
        const result = await Notification.requestPermission()
        setPermission(result)
        if (result !== "granted") {
          return
        }
      } else if (Notification.permission === "denied") {
        alert("Notifications are blocked. Please enable them in your browser settings.")
        return
      }
      setIsEnabled(true)
      localStorage.setItem(NOTIFICATION_KEY, "true")
    } else {
      // Disabling notifications
      setIsEnabled(false)
      localStorage.setItem(NOTIFICATION_KEY, "false")
    }
  }, [isEnabled])

  // Check if tweet contains keywords and show notification
  const notifyIfMatches = useCallback(
    (tweet: { author: string; content: string }) => {
      if (!isEnabled || Notification.permission !== "granted") {
        return false
      }

      const contentLower = tweet.content.toLowerCase()
      const matchedKeyword = KEYWORDS.find((keyword) => contentLower.includes(keyword.toLowerCase()))

      if (matchedKeyword) {
        new Notification(`New ${matchedKeyword} tweet from @${tweet.author}`, {
          body: tweet.content,
          icon: "/notification-bell.png",
          tag: `tweet-${Date.now()}`,
        })
        return true
      }

      return false
    },
    [isEnabled],
  )

  return {
    isEnabled,
    permission,
    toggleNotifications,
    notifyIfMatches,
  }
}
