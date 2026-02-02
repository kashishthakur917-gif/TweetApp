import { ProfileSettings } from "@/components/profile-settings"
import { SidebarNav } from "@/components/sidebar-nav"

export default function ProfilePage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto flex">
        <aside className="w-20 lg:w-64 border-r border-border p-4 sticky top-0 h-screen">
          <div className="mb-8">
            <h1 className="text-2xl font-bold hidden lg:block">TweetApp</h1>
          </div>
          <SidebarNav />
        </aside>
        <main className="flex-1 border-r border-border max-w-xl">
          <div className="border-b border-border p-4">
            <h2 className="text-xl font-bold">Profile</h2>
          </div>
          <ProfileSettings />
        </main>
        <aside className="hidden md:block w-80 p-4">
          <div className="bg-muted rounded-lg p-4">
            <h3 className="font-bold mb-2">About Notifications</h3>
            <p className="text-sm text-muted-foreground">
              When enabled, you will receive browser notifications for tweets containing specific keywords like
              &ldquo;cricket&rdquo; or &ldquo;science&rdquo;.
            </p>
            <p className="text-sm text-muted-foreground mt-2">
              Make sure to allow notifications in your browser when prompted.
            </p>
          </div>
        </aside>
      </div>
    </div>
  )
}
