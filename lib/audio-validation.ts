// Audio validation utilities for tweet uploads

export const MAX_AUDIO_SIZE_MB = 100
export const MAX_AUDIO_SIZE_BYTES = MAX_AUDIO_SIZE_MB * 1024 * 1024
export const MAX_AUDIO_DURATION_MINUTES = 5
export const MAX_AUDIO_DURATION_SECONDS = MAX_AUDIO_DURATION_MINUTES * 60

// IST upload window: 2:00 PM to 7:00 PM IST
export const UPLOAD_START_HOUR_IST = 14 // 2 PM
export const UPLOAD_END_HOUR_IST = 19 // 7 PM

export interface AudioValidationResult {
  isValid: boolean
  error?: string
}

export function validateAudioSize(file: File): AudioValidationResult {
  if (file.size > MAX_AUDIO_SIZE_BYTES) {
    const sizeMB = (file.size / (1024 * 1024)).toFixed(2)
    return {
      isValid: false,
      error: `File size (${sizeMB} MB) exceeds the maximum allowed size of ${MAX_AUDIO_SIZE_MB} MB`,
    }
  }
  return { isValid: true }
}

export function validateAudioDuration(durationSeconds: number): AudioValidationResult {
  if (durationSeconds > MAX_AUDIO_DURATION_SECONDS) {
    const durationMinutes = (durationSeconds / 60).toFixed(1)
    return {
      isValid: false,
      error: `Audio duration (${durationMinutes} min) exceeds the maximum allowed duration of ${MAX_AUDIO_DURATION_MINUTES} minutes`,
    }
  }
  return { isValid: true }
}

export function getISTTime(): Date {
  // Get current UTC time and convert to IST (UTC+5:30)
  const now = new Date()
  const utc = now.getTime() + now.getTimezoneOffset() * 60000
  const istOffset = 5.5 * 60 * 60 * 1000 // IST is UTC+5:30
  return new Date(utc + istOffset)
}

export function isWithinUploadWindow(): { allowed: boolean; message: string; currentTimeIST: string } {
  const istTime = getISTTime()
  const currentHour = istTime.getHours()
  const currentMinutes = istTime.getMinutes()

  const timeString = istTime.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  })

  if (currentHour >= UPLOAD_START_HOUR_IST && currentHour < UPLOAD_END_HOUR_IST) {
    return {
      allowed: true,
      message: `Audio uploads are open until 7:00 PM IST`,
      currentTimeIST: timeString,
    }
  }

  return {
    allowed: false,
    message: `Audio uploads are only allowed between 2:00 PM and 7:00 PM IST. Current IST time: ${timeString}`,
    currentTimeIST: timeString,
  }
}

export function getAudioDuration(file: File): Promise<number> {
  return new Promise((resolve, reject) => {
    const audio = new Audio()
    audio.preload = "metadata"

    audio.onloadedmetadata = () => {
      URL.revokeObjectURL(audio.src)
      resolve(audio.duration)
    }

    audio.onerror = () => {
      URL.revokeObjectURL(audio.src)
      reject(new Error("Failed to load audio file"))
    }

    audio.src = URL.createObjectURL(file)
  })
}
