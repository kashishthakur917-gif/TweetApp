"use client"

import { useState } from "react"
import { TweetCard, type Tweet } from "@/components/tweet-card"
import { AudioTweetComposer } from "@/components/audio-tweet-composer"
import { TweetLimitBanner } from "@/components/tweet-limit-banner"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { useNotificationContext } from "@/contexts/notification-context"
import { useSubscription } from "@/contexts/subscription-context"
import { Bell, BellOff, Mic } from "lucide-react"

const SAMPLE_TWEETS: Tweet[] = [
  {
    id: "1",
    author: "Sports Daily",
    handle: "sportsdaily",
    avatar: "/sports-news-avatar.jpg",
    content: "Breaking: India wins the cricket World Cup in a thrilling final! What an incredible match!",
    timestamp: "2m",
    likes: 1234,
    retweets: 567,
    replies: 89,
  },
  {
    id: "2",
    author: "Tech News",
    handle: "technews",
    avatar: "/tech-news-avatar.png",
    content: "New breakthrough in quantum computing announced today. The future of technology is here!",
    timestamp: "15m",
    likes: 456,
    retweets: 123,
    replies: 34,
  },
  {
    id: "3",
    author: "Science Weekly",
    handle: "scienceweekly",
    avatar: "/science-magazine-avatar.jpg",
    content:
      "Amazing discovery: Scientists have found evidence of water on Mars! This changes everything we know about science and space exploration.",
    timestamp: "1h",
    likes: 2345,
    retweets: 890,
    replies: 156,
  },
  {
    id: "4",
    author: "Daily Updates",
    handle: "dailyupdates",
    avatar: "/news-avatar.png",
    content: "Good morning everyone! Hope you have a wonderful day ahead. What are your plans?",
    timestamp: "2h",
    likes: 234,
    retweets: 45,
    replies: 67,
  },
]

export function TweetFeed() {
  const [tweets, setTweets] = useState<Tweet[]>(SAMPLE_TWEETS)
  const [newTweet, setNewTweet] = useState("")
  const [highlightedId, setHighlightedId] = useState<string | null>(null)
  const [showAudioComposer, setShowAudioComposer] = useState(false)
  const { isEnabled, notifyIfMatches } = useNotificationContext()
  const { canPostTweet, incrementTweetCount } = useSubscription()

  const handlePostTweet = () => {
    if (!newTweet.trim()) return
    if (!canPostTweet()) return

    const tweet: Tweet = {
      id: Date.now().toString(),
      author: "You",
      handle: "user",
      avatar: "/diverse-user-avatars.png",
      content: newTweet,
      timestamp: "now",
      likes: 0,
      retweets: 0,
      replies: 0,
    }

    setTweets([tweet, ...tweets])
    incrementTweetCount()

    const notified = notifyIfMatches({ author: tweet.author, content: tweet.content })
    if (notified) {
      setHighlightedId(tweet.id)
      setTimeout(() => setHighlightedId(null), 3000)
    }

    setNewTweet("")
  }

  const handlePostAudioTweet = (caption: string, audioUrl: string, audioDuration: number) => {
    if (!canPostTweet()) return

    const tweet: Tweet = {
      id: Date.now().toString(),
      author: "You",
      handle: "user",
      avatar: "/diverse-user-avatars.png",
      content: caption,
      timestamp: "now",
      likes: 0,
      retweets: 0,
      replies: 0,
      audioUrl,
      audioDuration,
    }

    setTweets([tweet, ...tweets])
    incrementTweetCount()

    if (caption) {
      const notified = notifyIfMatches({ author: tweet.author, content: caption })
      if (notified) {
        setHighlightedId(tweet.id)
        setTimeout(() => setHighlightedId(null), 3000)
      }
    }

    setShowAudioComposer(false)
  }

  const canPost = canPostTweet()

  return (
    <div className="space-y-4">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-bold">Home</h2>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          {isEnabled ? (
            <>
              <Bell className="h-4 w-4 text-primary" />
              <span>Notifications on</span>
            </>
          ) : (
            <>
              <BellOff className="h-4 w-4" />
              <span>Notifications off</span>
            </>
          )}
        </div>
      </div>

      <TweetLimitBanner />

      {showAudioComposer ? (
        <AudioTweetComposer onPost={handlePostAudioTweet} onCancel={() => setShowAudioComposer(false)} />
      ) : (
        <div className="rounded-lg border border-border bg-card p-4">
          <Textarea
            placeholder={
              canPost
                ? "What's happening? Try posting about cricket or science!"
                : "Tweet limit reached. Upgrade your plan to post more."
            }
            value={newTweet}
            onChange={(e) => setNewTweet(e.target.value)}
            className="min-h-[80px] resize-none border-0 bg-transparent p-0 focus-visible:ring-0"
            disabled={!canPost}
          />
          <div className="mt-2 flex items-center justify-between">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowAudioComposer(true)}
              className="gap-2 text-primary"
              disabled={!canPost}
            >
              <Mic className="h-4 w-4" />
              Audio Tweet
            </Button>
            <Button onClick={handlePostTweet} disabled={!newTweet.trim() || !canPost}>
              Post
            </Button>
          </div>
        </div>
      )}

      <div className="space-y-3">
        {tweets.map((tweet) => (
          <TweetCard key={tweet.id} tweet={tweet} highlight={highlightedId === tweet.id} />
        ))}
      </div>
    </div>
  )
}
