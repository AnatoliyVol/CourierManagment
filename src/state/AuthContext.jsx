import { createContext, useContext, useMemo, useState } from 'react'
import { apiRequest } from '../api/client.js'
import { tokenStorage } from './tokenStorage.js'
import { useLastActivity } from './useLastActivity.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => tokenStorage.getToken())
  const [user, setUser] = useState(() => tokenStorage.getUser())
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [sessionExpired, setSessionExpired] = useState(false)
  const [refreshing, setRefreshing] = useState(false)
  const { lastActivity, touch } = useLastActivity()

  const login = async (credentials) => {
    setLoading(true)
    setError(null)
    try {
      const data = await apiRequest('/auth/login', { method: 'POST', body: credentials })
      tokenStorage.saveSession(data.token, data.user)
      setToken(data.token)
      setUser(data.user)
      touch()
      return data
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }

  const logout = () => {
    tokenStorage.clear()
    setToken(null)
    setUser(null)
    setSessionExpired(false)
  }

  const refreshSession = async () => {
    if (refreshing || !token) return
    setRefreshing(true)
    try {
      const data = await apiRequest('/auth/refresh', { method: 'POST', token })
      tokenStorage.saveToken(data.token)
      setToken(data.token)
    } catch {
      logout()
    } finally {
      setRefreshing(false)
    }
  }

  const updateUser = (updates) => {
    const updatedUser = { ...user, ...updates }
    tokenStorage.saveUser(updatedUser)
    setUser(updatedUser)
  }

  const value = useMemo(
    () => ({
      token,
      user,
      isAuthenticated: Boolean(token),
      loading,
      error,
      login,
      logout,
      refreshSession,
      updateUser,
      sessionExpired,
      lastActivity
    }),
    [token, user, loading, error, sessionExpired, lastActivity]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}

export const useSession = () => {
  const { token, sessionExpired, lastActivity } = useAuth()
  return {
    isValid: Boolean(token) && !sessionExpired,
    lastActivity,
    isExpired: sessionExpired
  }
}