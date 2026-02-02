"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Bell, BellOff, CheckCircle2, XCircle, AlertCircle } from "lucide-react"
import { useNotificationContext } from "@/contexts/notification-context"
import { useAuth } from "@/contexts/auth-context"
import { LoginHistoryDisplay } from "@/components/login-history-display"

export function ProfileSettings() {
  const { isEnabled, permission, toggleNotifications } = useNotificationContext()
  const { user } = useAuth()

  const getPermissionBadge = () => {
    switch (permission) {
      case "granted":
        return (
          <Badge variant="outline" className="gap-1 text-green-600 border-green-600">
            <CheckCircle2 className="h-3 w-3" />
            Allowed
          </Badge>
        )
      case "denied":
        return (
          <Badge variant="outline" className="gap-1 text-destructive border-destructive">
            <XCircle className="h-3 w-3" />
            Blocked
          </Badge>
        )
      default:
        return (
          <Badge variant="outline" className="gap-1 text-amber-600 border-amber-600">
            <AlertCircle className="h-3 w-3" />
            Not set
          </Badge>
        )
    }
  }

  return (
    <div className="p-4 space-y-6">
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center gap-4">
            <Avatar className="h-20 w-20">
              <AvatarImage src="/diverse-user-avatars.png" alt="Profile" />
              <AvatarFallback>U</AvatarFallback>
            </Avatar>
            <div>
              <h3 className="text-xl font-bold">Your Profile</h3>
              <p className="text-muted-foreground">{user?.email || "@user"}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            {isEnabled ? <Bell className="h-5 w-5 text-primary" /> : <BellOff className="h-5 w-5" />}
            Notification Settings
          </CardTitle>
          <CardDescription>Manage how you receive notifications for tweets</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <Label htmlFor="notifications" className="text-base font-medium">
                Keyword Notifications
              </Label>
              <p className="text-sm text-muted-foreground">
                Receive browser notifications for tweets containing &ldquo;cricket&rdquo; or &ldquo;science&rdquo;
              </p>
            </div>
            <Switch id="notifications" checked={isEnabled} onCheckedChange={toggleNotifications} />
          </div>

          <div className="border-t border-border pt-4">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-sm font-medium">Browser Permission</p>
                <p className="text-sm text-muted-foreground">
                  {permission === "denied"
                    ? "Notifications are blocked. Enable them in browser settings."
                    : permission === "granted"
                      ? "Your browser allows notifications from this site."
                      : "Permission will be requested when you enable notifications."}
                </p>
              </div>
              {getPermissionBadge()}
            </div>
          </div>

          <div className="bg-muted rounded-lg p-4">
            <h4 className="font-medium mb-2">Tracked Keywords</h4>
            <div className="flex gap-2">
              <Badge variant="secondary">cricket</Badge>
              <Badge variant="secondary">science</Badge>
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              When notifications are enabled, any tweet containing these keywords will trigger a browser notification
              showing the full tweet content.
            </p>
          </div>

          <div className="bg-primary/5 rounded-lg p-4 border border-primary/20">
            <h4 className="font-medium text-primary mb-1">How it works</h4>
            <ol className="text-sm text-muted-foreground space-y-1 list-decimal list-inside">
              <li>Enable notifications using the toggle above</li>
              <li>Allow browser notifications when prompted</li>
              <li>Post or receive tweets with &ldquo;cricket&rdquo; or &ldquo;science&rdquo;</li>
              <li>Get instant popup notifications with the tweet content</li>
            </ol>
          </div>
        </CardContent>
      </Card>

      {user?.email && <LoginHistoryDisplay userEmail={user.email} />}
    </div>
  )
}
