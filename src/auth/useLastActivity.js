import { useCallback, useEffect, useState } from 'react'

export function useLastActivity() {
  const [lastActivity, setLastActivity] = useState(Date.now())
  const touch = useCallback(() => setLastActivity(Date.now()), [])

  useEffect(() => {
    window.addEventListener('click', touch)
    window.addEventListener('keypress', touch)
    return () => {
      window.removeEventListener('click', touch)
      window.removeEventListener('keypress', touch)
    }
  }, [touch])

  return { lastActivity, touch }
}