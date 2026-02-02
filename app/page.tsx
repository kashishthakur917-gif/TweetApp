import { TweetFeed } from "@/components/tweet-feed"
import { SidebarNav } from "@/components/sidebar-nav"
import Link from "next/link"

export default function HomePage() {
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
          <div className="p-4">
            <TweetFeed />
          </div>
        </main>
        <aside className="hidden md:block w-80 p-4">
          <div className="bg-muted rounded-lg p-4 space-y-4">
            <div>
              <h3 className="font-bold mb-2">Notification Keywords</h3>
              <p className="text-sm text-muted-foreground">
                Tweets containing <span className="font-medium text-primary">cricket</span> or{" "}
                <span className="font-medium text-primary">science</span> will trigger browser notifications when
                enabled.
              </p>
              <p className="text-sm text-muted-foreground mt-2">
                Go to your{" "}
                <Link href="/profile" className="text-primary underline">
                  Profile
                </Link>{" "}
                to manage notification settings.
              </p>
            </div>

            <div className="border-t border-border pt-4">
              <h3 className="font-bold mb-2">Audio Tweets</h3>
              <p className="text-sm text-muted-foreground">Record or upload voice tweets! Requirements:</p>
              <ul className="text-sm text-muted-foreground mt-2 space-y-1 list-disc list-inside">
                <li>Email OTP verification required</li>
                <li>Max 5 minutes duration</li>
                <li>Max 100 MB file size</li>
                <li>Upload window: 2-7 PM IST</li>
              </ul>
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}
