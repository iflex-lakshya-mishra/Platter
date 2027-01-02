import { useSyncExternalStore } from 'react'
import { endSession, fetchProfile, refreshSession, signIn, signUp } from '../api/authApi'

let state = { accessToken: null, user: null, isLoading: true }
const listeners = new Set()
let restoreRequest

const publish = (nextState) => {
  state = { ...state, ...nextState }
  listeners.forEach((listener) => listener())
}

const subscribe = (listener) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

const getSnapshot = () => state

export const useAuth = () => {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, getSnapshot)
  return {
    ...snapshot,
    isAuthenticated: Boolean(snapshot.accessToken && snapshot.user),
  }
}

export const setSession = ({ accessToken, user }) => {
  publish({ accessToken, user, isLoading: false })
}

export const login = async (credentials) => {
  const session = await signIn(credentials)
  setSession(session)
  return session
}

export const register = async (details) => {
  const session = await signUp(details)
  setSession(session)
  return session
}

export const restoreSession = () => {
  if (restoreRequest) return restoreRequest

  restoreRequest = (async () => {
    try {
      const accessToken = await refreshSession()
      const user = await fetchProfile(accessToken)
      setSession({ accessToken, user })
    } catch {
      publish({ accessToken: null, user: null, isLoading: false })
    } finally {
      restoreRequest = undefined
    }
  })()

  return restoreRequest
}

export const logout = async () => {
  try {
    await endSession()
  } finally {
    publish({ accessToken: null, user: null, isLoading: false })
  }
}
