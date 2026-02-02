// Payment is only allowed between 10:00 AM and 11:00 AM IST
export function isPaymentTimeAllowed(): boolean {
  const now = new Date()

  // Convert to IST (UTC+5:30)
  const istOffset = 5.5 * 60 * 60 * 1000
  const utcTime = now.getTime() + now.getTimezoneOffset() * 60 * 1000
  const istTime = new Date(utcTime + istOffset)

  const hours = istTime.getHours()
  const minutes = istTime.getMinutes()

  // Allow between 10:00 AM (10:00) and 11:00 AM (10:59) IST
  return hours === 10
}

export function getCurrentISTTime(): string {
  const now = new Date()
  const istOffset = 5.5 * 60 * 60 * 1000
  const utcTime = now.getTime() + now.getTimezoneOffset() * 60 * 1000
  const istTime = new Date(utcTime + istOffset)

  return istTime.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  })
}

export function getPaymentWindowStatus(): {
  isOpen: boolean
  message: string
  currentTime: string
} {
  const isOpen = isPaymentTimeAllowed()
  const currentTime = getCurrentISTTime()

  if (isOpen) {
    return {
      isOpen: true,
      message: "Payment window is open! You can make purchases now.",
      currentTime,
    }
  }

  return {
    isOpen: false,
    message: "Payment window is closed. Payments are only accepted between 10:00 AM and 11:00 AM IST.",
    currentTime,
  }
}
