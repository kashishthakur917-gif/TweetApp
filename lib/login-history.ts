// Login history management

export interface LoginRecord {
  id: string
  email: string
  browser: string
  os: string
  deviceType: "desktop" | "laptop" | "mobile"
  ipAddress: string
  timestamp: string
  authMethod: "otp" | "direct"
  success: boolean
}

const LOGIN_HISTORY_KEY = "tweet_app_login_history"
const MAX_HISTORY_RECORDS = 50

export function getLoginHistory(): LoginRecord[] {
  if (typeof window === "undefined") return []

  const stored = localStorage.getItem(LOGIN_HISTORY_KEY)
  if (!stored) return []

  try {
    return JSON.parse(stored)
  } catch {
    return []
  }
}

export function addLoginRecord(record: Omit<LoginRecord, "id" | "timestamp">): LoginRecord {
  const newRecord: LoginRecord = {
    ...record,
    id: crypto.randomUUID(),
    timestamp: new Date().toISOString(),
  }

  const history = getLoginHistory()
  history.unshift(newRecord)

  // Keep only the most recent records
  const trimmedHistory = history.slice(0, MAX_HISTORY_RECORDS)

  localStorage.setItem(LOGIN_HISTORY_KEY, JSON.stringify(trimmedHistory))

  return newRecord
}

export function getUserLoginHistory(email: string): LoginRecord[] {
  return getLoginHistory().filter((record) => record.email === email)
}

export function clearLoginHistory(): void {
  localStorage.removeItem(LOGIN_HISTORY_KEY)
}

export function formatLoginTime(timestamp: string): string {
  const date = new Date(timestamp)
  return date.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  })
}
