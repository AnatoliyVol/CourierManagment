import { useState } from 'react'

const MAX_LOGIN_ATTEMPTS = 5
const LOCKOUT_DURATION = 300000

export function useLoginLockout() {
  const [attempts, setAttempts] = useState(0)
  const [lockoutEnd, setLockoutEnd] = useState(null)

  const isLocked = () => lockoutEnd !== null && Date.now() < lockoutEnd

  const registerFailure = () => {
    const nextAttempts = attempts + 1
    setAttempts(nextAttempts)
    if (nextAttempts >= MAX_LOGIN_ATTEMPTS) {
      setLockoutEnd(Date.now() + LOCKOUT_DURATION)
    }
  }

  return { isLocked, registerFailure }
}