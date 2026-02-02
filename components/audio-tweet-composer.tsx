"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { useAudioRecorder } from "@/hooks/use-audio-recorder"
import { useAuth } from "@/contexts/auth-context"
import { OtpVerificationModal } from "@/components/otp-verification-modal"
import {
  validateAudioSize,
  validateAudioDuration,
  isWithinUploadWindow,
  getAudioDuration,
  MAX_AUDIO_SIZE_MB,
  MAX_AUDIO_DURATION_MINUTES,
} from "@/lib/audio-validation"
import { Mic, Square, Upload, Play, Pause, Trash2, Clock, AlertCircle, CheckCircle2, Loader2, X } from "lucide-react"

interface AudioTweetComposerProps {
  onPost: (caption: string, audioUrl: string, audioDuration: number) => void
  onCancel: () => void
}

export function AudioTweetComposer({ onPost, onCancel }: AudioTweetComposerProps) {
  const { isAuthenticated } = useAuth()
  const [showOtpModal, setShowOtpModal] = useState(false)
  const [isVerified, setIsVerified] = useState(false)
  const [caption, setCaption] = useState("")
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)
  const [uploadedAudioUrl, setUploadedAudioUrl] = useState<string | null>(null)
  const [uploadedDuration, setUploadedDuration] = useState<number>(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [validationError, setValidationError] = useState<string | null>(null)
  const [isValidating, setIsValidating] = useState(false)
  const [uploadWindow, setUploadWindow] = useState(isWithinUploadWindow())

  const audioRef = useRef<HTMLAudioElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const {
    isRecording,
    duration: recordingDuration,
    audioBlob,
    audioUrl: recordedAudioUrl,
    error: recorderError,
    startRecording,
    stopRecording,
    resetRecording,
  } = useAudioRecorder()

  // Update upload window status every minute
  useEffect(() => {
    const interval = setInterval(() => {
      setUploadWindow(isWithinUploadWindow())
    }, 60000)
    return () => clearInterval(interval)
  }, [])

  // Check authentication status
  useEffect(() => {
    if (isAuthenticated) {
      setIsVerified(true)
    }
  }, [isAuthenticated])

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setValidationError(null)
    setIsValidating(true)

    // Validate file size
    const sizeValidation = validateAudioSize(file)
    if (!sizeValidation.isValid) {
      setValidationError(sizeValidation.error!)
      setIsValidating(false)
      return
    }

    try {
      // Get and validate duration
      const duration = await getAudioDuration(file)
      const durationValidation = validateAudioDuration(duration)
      if (!durationValidation.isValid) {
        setValidationError(durationValidation.error!)
        setIsValidating(false)
        return
      }

      // Clear any previous recording
      resetRecording()

      // Set uploaded file
      setUploadedFile(file)
      setUploadedAudioUrl(URL.createObjectURL(file))
      setUploadedDuration(duration)
      setIsValidating(false)
    } catch {
      setValidationError("Failed to process audio file. Please try a different file.")
      setIsValidating(false)
    }
  }

  const handleRecordingComplete = async () => {
    if (!audioBlob) return

    setValidationError(null)
    setIsValidating(true)

    // Validate file size
    const sizeValidation = validateAudioSize(audioBlob as File)
    if (!sizeValidation.isValid) {
      setValidationError(sizeValidation.error!)
      setIsValidating(false)
      return
    }

    // Validate duration
    const durationValidation = validateAudioDuration(recordingDuration)
    if (!durationValidation.isValid) {
      setValidationError(durationValidation.error!)
      setIsValidating(false)
      return
    }

    setIsValidating(false)
  }

  useEffect(() => {
    if (audioBlob) {
      handleRecordingComplete()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [audioBlob])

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

  const handleClearAudio = () => {
    resetRecording()
    if (uploadedAudioUrl) {
      URL.revokeObjectURL(uploadedAudioUrl)
    }
    setUploadedFile(null)
    setUploadedAudioUrl(null)
    setUploadedDuration(0)
    setValidationError(null)
    setIsPlaying(false)
  }

  const handlePost = () => {
    if (!isVerified) {
      setShowOtpModal(true)
      return
    }

    if (!uploadWindow.allowed) {
      setValidationError(uploadWindow.message)
      return
    }

    const audioUrl = recordedAudioUrl || uploadedAudioUrl
    const audioDuration = recordedAudioUrl ? recordingDuration : uploadedDuration

    if (audioUrl) {
      onPost(caption, audioUrl, audioDuration)
    }
  }

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  const currentAudioUrl = recordedAudioUrl || uploadedAudioUrl
  const currentDuration = recordedAudioUrl ? recordingDuration : uploadedDuration
  const hasAudio = !!currentAudioUrl

  return (
    <>
      <Card className="border-primary/20">
        <CardContent className="p-4 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold flex items-center gap-2">
              <Mic className="h-4 w-4 text-primary" />
              Audio Tweet
            </h3>
            <Button variant="ghost" size="icon" onClick={onCancel}>
              <X className="h-4 w-4" />
            </Button>
          </div>

          {/* Time window status */}
          <Alert variant={uploadWindow.allowed ? "default" : "destructive"}>
            <Clock className="h-4 w-4" />
            <AlertTitle>Upload Window</AlertTitle>
            <AlertDescription>
              {uploadWindow.message}
              <br />
              <span className="text-xs">Current IST: {uploadWindow.currentTimeIST}</span>
            </AlertDescription>
          </Alert>

          {/* Verification status */}
          {!isVerified && (
            <Alert>
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Verification Required</AlertTitle>
              <AlertDescription>
                You need to verify your email via OTP before uploading audio tweets.
                <Button variant="link" className="p-0 h-auto ml-1" onClick={() => setShowOtpModal(true)}>
                  Verify now
                </Button>
              </AlertDescription>
            </Alert>
          )}

          {isVerified && (
            <div className="flex items-center gap-2 text-sm text-green-600">
              <CheckCircle2 className="h-4 w-4" />
              Email verified
            </div>
          )}

          {/* Limits info */}
          <div className="flex gap-2 flex-wrap">
            <Badge variant="outline" className="text-xs">
              Max {MAX_AUDIO_DURATION_MINUTES} min
            </Badge>
            <Badge variant="outline" className="text-xs">
              Max {MAX_AUDIO_SIZE_MB} MB
            </Badge>
            <Badge variant="outline" className="text-xs">
              2 PM - 7 PM IST
            </Badge>
          </div>

          {/* Recording controls */}
          {!hasAudio && (
            <div className="space-y-4">
              <div className="flex items-center justify-center gap-4 py-6 border rounded-lg border-dashed">
                {!isRecording ? (
                  <>
                    <Button
                      variant="outline"
                      size="lg"
                      onClick={startRecording}
                      disabled={!uploadWindow.allowed || !isVerified}
                      className="gap-2 bg-transparent"
                    >
                      <Mic className="h-5 w-5" />
                      Record
                    </Button>
                    <span className="text-muted-foreground">or</span>
                    <Button
                      variant="outline"
                      size="lg"
                      onClick={() => fileInputRef.current?.click()}
                      disabled={!uploadWindow.allowed || !isVerified}
                      className="gap-2"
                    >
                      <Upload className="h-5 w-5" />
                      Upload
                    </Button>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="audio/*"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </>
                ) : (
                  <div className="flex flex-col items-center gap-4">
                    <div className="flex items-center gap-3">
                      <div className="h-3 w-3 rounded-full bg-red-500 animate-pulse" />
                      <span className="font-mono text-2xl">{formatDuration(recordingDuration)}</span>
                    </div>
                    <Progress value={(recordingDuration / (MAX_AUDIO_DURATION_MINUTES * 60)) * 100} className="w-48" />
                    <Button variant="destructive" size="lg" onClick={stopRecording} className="gap-2">
                      <Square className="h-4 w-4" />
                      Stop Recording
                    </Button>
                  </div>
                )}
              </div>

              {recorderError && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{recorderError}</AlertDescription>
                </Alert>
              )}
            </div>
          )}

          {/* Audio preview */}
          {hasAudio && (
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                <Button variant="ghost" size="icon" onClick={handlePlayPause}>
                  {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
                </Button>
                <div className="flex-1">
                  <div className="h-2 bg-primary/20 rounded-full overflow-hidden">
                    <div className="h-full bg-primary w-0 transition-all" />
                  </div>
                </div>
                <span className="text-sm font-mono">{formatDuration(currentDuration)}</span>
                <Button variant="ghost" size="icon" onClick={handleClearAudio}>
                  <Trash2 className="h-4 w-4 text-destructive" />
                </Button>
              </div>
              <audio ref={audioRef} src={currentAudioUrl!} onEnded={() => setIsPlaying(false)} className="hidden" />
              {uploadedFile && (
                <p className="text-xs text-muted-foreground">
                  File: {uploadedFile.name} ({(uploadedFile.size / (1024 * 1024)).toFixed(2)} MB)
                </p>
              )}
            </div>
          )}

          {/* Validation errors */}
          {validationError && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{validationError}</AlertDescription>
            </Alert>
          )}

          {isValidating && (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Loader2 className="h-4 w-4 animate-spin" />
              Validating audio...
            </div>
          )}

          {/* Caption */}
          <Textarea
            placeholder="Add a caption to your audio tweet (optional)..."
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            className="resize-none"
            rows={2}
          />

          {/* Post button */}
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={onCancel}>
              Cancel
            </Button>
            <Button
              onClick={handlePost}
              disabled={!hasAudio || !!validationError || isValidating || !uploadWindow.allowed}
            >
              {!isVerified ? "Verify & Post" : "Post Audio Tweet"}
            </Button>
          </div>
        </CardContent>
      </Card>

      <OtpVerificationModal open={showOtpModal} onOpenChange={setShowOtpModal} onVerified={() => setIsVerified(true)} />
    </>
  )
}
