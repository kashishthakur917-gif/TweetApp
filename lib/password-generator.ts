/**
 * Generates a random password using only uppercase and lowercase letters.
 * No numbers or special characters are included.
 */
export function generatePassword(length = 12): string {
  const uppercaseLetters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
  const lowercaseLetters = "abcdefghijklmnopqrstuvwxyz"
  const allLetters = uppercaseLetters + lowercaseLetters

  let password = ""

  // Ensure at least one uppercase and one lowercase letter
  password += uppercaseLetters.charAt(Math.floor(Math.random() * uppercaseLetters.length))
  password += lowercaseLetters.charAt(Math.floor(Math.random() * lowercaseLetters.length))

  // Fill the rest with random letters
  for (let i = 2; i < length; i++) {
    password += allLetters.charAt(Math.floor(Math.random() * allLetters.length))
  }

  // Shuffle the password to randomize the position of guaranteed characters
  return password
    .split("")
    .sort(() => Math.random() - 0.5)
    .join("")
}

/**
 * Checks the last reset date and determines if user can request a reset today.
 * Returns true if allowed, false if already used today.
 */
export function canRequestPasswordReset(identifier: string): boolean {
  const storageKey = `password_reset_${identifier}`
  const lastResetDate = localStorage.getItem(storageKey)

  if (!lastResetDate) {
    return true
  }

  const today = new Date().toDateString()
  return lastResetDate !== today
}

/**
 * Records that a password reset was requested today for the given identifier.
 */
export function recordPasswordResetRequest(identifier: string): void {
  const storageKey = `password_reset_${identifier}`
  const today = new Date().toDateString()
  localStorage.setItem(storageKey, today)
}

/**
 * Validates if the input is a valid email format.
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

/**
 * Validates if the input is a valid phone number format.
 * Accepts formats like: +1234567890, 123-456-7890, (123) 456-7890, etc.
 */
export function isValidPhone(phone: string): boolean {
  const phoneRegex = /^[+]?[(]?[0-9]{3}[)]?[-\s.]?[0-9]{3}[-\s.]?[0-9]{4,6}$/
  return phoneRegex.test(phone.replace(/\s/g, ""))
}
