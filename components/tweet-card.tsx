"use client"

import { useState, useRef } from "react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent } from "@/components/ui/card"
import { Heart, MessageCircle, Repeat2, Share, Play, Pause, Volume2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export interface Tweet {
  id: string
  author: string
  handle: string
  avatar: string
  content: string
  timestamp: string
  likes: number
  retweets: number
  replies: number
  audioUrl?: string
  audioDuration?: number
}

interface TweetCardProps {
  tweet: Tweet
  highlight?: boolean
}

export function TweetCard({ tweet, highlight }: TweetCardProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const audioRef = useRef<HTMLAudioElement>(null)

  // Highlight cricket and science keywords
  const highlightedContent = tweet.content.replace(
    /(cricket|science)/gi,
    '<mark class="bg-primary/20 text-primary px-1 rounded">$1</mark>',
  )

  const handlePlayPause = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause()
      } else {
        audioRef.current.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime)
    }
  }

  const progressPercent = tweet.audioDuration ? (currentTime / tweet.audioDuration) * 100 : 0

  return (
    <Card className={`transition-all ${highlight ? "ring-2 ring-primary animate-pulse" : ""}`}>
      <CardContent className="p-4">
        <div className="flex gap-3">
          <Avatar>
            <AvatarImage src={tweet.avatar || "/placeholder.svg"} alt={tweet.author} />
            <AvatarFallback>{tweet.author[0]}</AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-semibold truncate">{tweet.author}</span>
              <span className="text-muted-foreground text-sm">@{tweet.handle}</span>
              <span className="text-muted-foreground text-sm">·</span>
              <span className="text-muted-foreground text-sm">{tweet.timestamp}</span>
              {tweet.audioUrl && (
                <Badge variant="secondary" className="ml-auto gap-1 text-xs">
                  <Volume2 className="h-3 w-3" />
                  Audio
                </Badge>
              )}
            </div>

            {tweet.content && (
              <p className="mt-1 text-foreground" dangerouslySetInnerHTML={{ __html: highlightedContent }} />
            )}

            {tweet.audioUrl && (
              <div className="mt-3 p-3 bg-muted rounded-lg">
                <div className="flex items-center gap-3">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={handlePlayPause}
                    className="h-10 w-10 rounded-full bg-primary text-primary-foreground hover:bg-primary/90"
                  >
                    {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5 ml-0.5" />}
                  </Button>
                  <div className="flex-1">
                    <div className="h-2 bg-background rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary transition-all duration-200"
                        style={{ width: `${progressPercent}%` }}
                      />
                    </div>
                  </div>
                  <span className="text-sm font-mono text-muted-foreground">
                    {formatDuration(currentTime)} / {formatDuration(tweet.audioDuration || 0)}
                  </span>
                </div>
                <audio
                  ref={audioRef}
                  src={tweet.audioUrl}
                  onTimeUpdate={handleTimeUpdate}
                  onEnded={() => {
                    setIsPlaying(false)
                    setCurrentTime(0)
                  }}
                  className="hidden"
                />
              </div>
            )}

            <div className="flex items-center justify-between mt-3 max-w-md">
              <Button variant="ghost" size="sm" className="gap-1 text-muted-foreground hover:text-primary">
                <MessageCircle className="h-4 w-4" />
                <span className="text-xs">{tweet.replies}</span>
              </Button>
              <Button variant="ghost" size="sm" className="gap-1 text-muted-foreground hover:text-green-500">
                <Repeat2 className="h-4 w-4" />
                <span className="text-xs">{tweet.retweets}</span>
              </Button>
              <Button variant="ghost" size="sm" className="gap-1 text-muted-foreground hover:text-red-500">
                <Heart className="h-4 w-4" />
                <span className="text-xs">{tweet.likes}</span>
              </Button>
              <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-primary">
                <Share className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
