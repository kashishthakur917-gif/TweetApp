"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Home, User, KeyRound, CreditCard, Settings, LogIn } from "lucide-react"
import { cn } from "@/lib/utils"
import { useLanguage } from "@/contexts/language-context"

export function SidebarNav() {
  const pathname = usePathname()
  const { t } = useLanguage()

  const navItems = [
    { href: "/", labelKey: "nav.home", icon: Home },
    { href: "/profile", labelKey: "nav.profile", icon: User },
    { href: "/pricing", labelKey: "nav.pricing", icon: CreditCard },
    { href: "/forgot-password", labelKey: "nav.forgotPassword", icon: KeyRound },
    { href: "/settings", labelKey: "nav.settings", icon: Settings },
    { href: "/login", labelKey: "nav.login", icon: LogIn },
  ]

  return (
    <nav className="space-y-1">
      {navItems.map((item) => {
        const Icon = item.icon
        const isActive = pathname === item.href

        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex items-center gap-3 px-4 py-3 rounded-full text-lg font-medium transition-colors",
              isActive ? "bg-primary/10 text-primary" : "text-foreground hover:bg-muted",
            )}
          >
            <Icon className="h-6 w-6" />
            <span className="hidden lg:inline">{t(item.labelKey)}</span>
          </Link>
        )
      })}
    </nav>
  )
}
