import { useCallback, useEffect, useMemo, useState } from 'react'
import api from '../api/axios'
import AuthContext from './auth-context'

export const AuthProvider = ({ children }) => {
  const [accessToken, setAccessToken] = useState(null)
  const [user, setUser] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    let isMounted = true

    const restoreSession = async () => {
      try {
        const { data } = await api.post('/api/auth/refresh')
        const token = data.accessToken
        const profile = await api.get('/api/auth/me', {
          headers: { Authorization: `Bearer ${token}` },
        })

        if (isMounted) {
          setAccessToken(token)
          setUser(profile.data.user)
        }
      } catch {
        // No valid refresh cookie means the user needs to log in.
      } finally {
        if (isMounted) setIsLoading(false)
      }
    }

    restoreSession()
    return () => {
      isMounted = false
    }
  }, [])

  const login = useCallback((token, nextUser) => {
    setAccessToken(token)
    setUser(nextUser)
  }, [])

  const logout = useCallback(async () => {
    try {
      await api.post('/api/auth/logout')
    } finally {
      setAccessToken(null)
      setUser(null)
    }
  }, [])

  const value = useMemo(
    () => ({ accessToken, user, isAuthenticated: Boolean(accessToken), isLoading, login, logout }),
    [accessToken, user, isLoading, login, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
