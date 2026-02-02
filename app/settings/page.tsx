import { LanguageSelector } from "@/components/language-selector"
import { SidebarNav } from "@/components/sidebar-nav"

export default function SettingsPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-[250px_1fr] gap-0 md:gap-4">
          {/* Sidebar */}
          <aside className="border-r border-border p-4 hidden md:block sticky top-0 h-screen">
            <div className="mb-8">
              <h1 className="text-2xl font-bold text-primary">TweetApp</h1>
            </div>
            <SidebarNav />
          </aside>

          {/* Main Content */}
          <main className="p-4 space-y-6">
            <div className="border-b border-border pb-4">
              <h2 className="text-xl font-bold">Settings</h2>
              <p className="text-muted-foreground">Manage your app preferences</p>
            </div>

            <LanguageSelector />
          </main>
        </div>
      </div>
    </div>
  )
}
