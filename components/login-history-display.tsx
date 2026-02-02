"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { History, Monitor, Laptop, Smartphone, Globe, Clock, Shield, Trash2, CheckCircle2, Key } from "lucide-react"
import { getUserLoginHistory, clearLoginHistory, formatLoginTime, type LoginRecord } from "@/lib/login-history"

interface LoginHistoryDisplayProps {
  userEmail: string
}

export function LoginHistoryDisplay({ userEmail }: LoginHistoryDisplayProps) {
  const [history, setHistory] = useState<LoginRecord[]>([])

  useEffect(() => {
    setHistory(getUserLoginHistory(userEmail))
  }, [userEmail])

  const handleClearHistory = () => {
    clearLoginHistory()
    setHistory([])
  }

  const getDeviceIcon = (deviceType: string) => {
    switch (deviceType) {
      case "mobile":
        return <Smartphone className="h-4 w-4 text-blue-500" />
      case "laptop":
        return <Laptop className="h-4 w-4 text-purple-500" />
      default:
        return <Monitor className="h-4 w-4 text-green-500" />
    }
  }

  const getAuthMethodBadge = (method: "otp" | "direct") => {
    if (method === "otp") {
      return (
        <Badge variant="outline" className="text-amber-600 border-amber-600 gap-1">
          <Key className="h-3 w-3" />
          OTP Verified
        </Badge>
      )
    }
    return (
      <Badge variant="outline" className="text-green-600 border-green-600 gap-1">
        <CheckCircle2 className="h-3 w-3" />
        Direct Login
      </Badge>
    )
  }

  if (history.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <History className="h-5 w-5 text-primary" />
            Login History
          </CardTitle>
          <CardDescription>Your recent login activity will appear here</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-muted-foreground">
            <Shield className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>No login history available yet.</p>
            <p className="text-sm">Your login sessions will be recorded here for security.</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <History className="h-5 w-5 text-primary" />
              Login History
            </CardTitle>
            <CardDescription>
              {history.length} login session{history.length !== 1 ? "s" : ""} recorded
            </CardDescription>
          </div>
          <Button variant="outline" size="sm" onClick={handleClearHistory}>
            <Trash2 className="h-4 w-4 mr-2" />
            Clear
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[400px] pr-4">
          <div className="space-y-4">
            {history.map((record, index) => (
              <div
                key={record.id}
                className={`p-4 rounded-lg border ${
                  index === 0 ? "border-primary/50 bg-primary/5" : "border-border bg-card"
                }`}
              >
                {index === 0 && (
                  <Badge className="mb-2" variant="default">
                    Current Session
                  </Badge>
                )}

                <div className="space-y-3">
                  {/* Timestamp */}
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    {formatLoginTime(record.timestamp)}
                  </div>

                  {/* Device and Browser Info */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="flex items-center gap-2">
                      {getDeviceIcon(record.deviceType)}
                      <span className="text-sm capitalize">{record.deviceType}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Globe className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">{record.browser}</span>
                    </div>
                  </div>

                  {/* OS and IP */}
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <span className="text-muted-foreground">OS: </span>
                      <span>{record.os}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">IP: </span>
                      <span className="font-mono text-xs">{record.ipAddress}</span>
                    </div>
                  </div>

                  {/* Auth Method */}
                  <div className="flex items-center justify-between pt-2 border-t border-border">
                    <span className="text-sm text-muted-foreground">Authentication:</span>
                    {getAuthMethodBadge(record.authMethod)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  )
}
