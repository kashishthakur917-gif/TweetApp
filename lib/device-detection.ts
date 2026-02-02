// Utility functions to detect browser, OS, device type, and validate mobile login time

export interface DeviceInfo {
  browser: string
  os: string
  deviceType: "desktop" | "laptop" | "mobile"
  ipAddress: string
  userAgent: string
}

export function detectBrowser(userAgent: string): string {
  if (userAgent.includes("Edg/") || userAgent.includes("Edge/")) {
    return "Microsoft Edge"
  }
  if (userAgent.includes("Chrome/") && !userAgent.includes("Edg/")) {
    return "Google Chrome"
  }
  if (userAgent.includes("Firefox/")) {
    return "Mozilla Firefox"
  }
  if (userAgent.includes("Safari/") && !userAgent.includes("Chrome/")) {
    return "Safari"
  }
  if (userAgent.includes("Opera/") || userAgent.includes("OPR/")) {
    return "Opera"
  }
  if (userAgent.includes("MSIE") || userAgent.includes("Trident/")) {
    return "Internet Explorer"
  }
  return "Unknown Browser"
}

export function detectOS(userAgent: string): string {
  if (userAgent.includes("Windows NT 10")) return "Windows 10"
  if (userAgent.includes("Windows NT 11") || (userAgent.includes("Windows NT 10") && userAgent.includes("Win64")))
    return "Windows 11"
  if (userAgent.includes("Windows")) return "Windows"
  if (userAgent.includes("Mac OS X")) return "macOS"
  if (userAgent.includes("Android")) return "Android"
  if (userAgent.includes("iPhone") || userAgent.includes("iPad")) return "iOS"
  if (userAgent.includes("Linux")) return "Linux"
  return "Unknown OS"
}

export function detectDeviceType(userAgent: string): "desktop" | "laptop" | "mobile" {
  const mobileKeywords = ["Mobile", "Android", "iPhone", "iPad", "iPod", "BlackBerry", "Windows Phone", "webOS"]

  const isMobile = mobileKeywords.some((keyword) => userAgent.includes(keyword))

  if (isMobile) {
    return "mobile"
  }

  // Distinguish between laptop and desktop based on common patterns
  // Laptops typically have smaller screen indicators or specific markers
  if (userAgent.includes("Macintosh") || userAgent.includes("MacBook")) {
    return "laptop"
  }

  return "desktop"
}

export function isMicrosoftBrowser(browser: string): boolean {
  return browser === "Microsoft Edge" || browser === "Internet Explorer"
}

export function isChromeBrowser(browser: string): boolean {
  return browser === "Google Chrome"
}

// Check if current time is within mobile login window (10:00 AM - 1:00 PM IST)
export function isMobileLoginTimeAllowed(): { allowed: boolean; currentIST: string; message: string } {
  const now = new Date()

  // Convert to IST (UTC + 5:30)
  const utcTime = now.getTime() + now.getTimezoneOffset() * 60000
  const istOffset = 5.5 * 60 * 60 * 1000
  const istTime = new Date(utcTime + istOffset)

  const hours = istTime.getHours()
  const minutes = istTime.getMinutes()

  const currentIST = istTime.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  })

  // Login allowed between 10:00 AM (10:00) and 1:00 PM (13:00) IST
  const isWithinWindow = hours >= 10 && hours < 13

  if (isWithinWindow) {
    return {
      allowed: true,
      currentIST,
      message: "Mobile login is currently available (10:00 AM - 1:00 PM IST)",
    }
  }

  return {
    allowed: false,
    currentIST,
    message: "Mobile login is only available between 10:00 AM and 1:00 PM IST",
  }
}

export function getDeviceInfo(): DeviceInfo {
  const userAgent = typeof navigator !== "undefined" ? navigator.userAgent : ""

  return {
    browser: detectBrowser(userAgent),
    os: detectOS(userAgent),
    deviceType: detectDeviceType(userAgent),
    ipAddress: "", // Will be fetched separately
    userAgent,
  }
}
