import { PricingSection } from "@/components/pricing-section"
import { SidebarNav } from "@/components/sidebar-nav"

export default function PricingPage() {
  return (
    <div className="flex min-h-screen bg-background">
      <SidebarNav />
      <main className="flex-1 p-6 lg:p-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8">
            <h1 className="text-3xl font-bold tracking-tight">Subscription Plans</h1>
            <p className="mt-2 text-muted-foreground">
              Choose a plan that fits your tweeting needs. Upgrade anytime to post more.
            </p>
          </div>
          <PricingSection />
        </div>
      </main>
    </div>
  )
}
