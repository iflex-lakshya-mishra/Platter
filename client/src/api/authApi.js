import api from './axios'

export const signIn = async (credentials) => {
  const { data } = await api.post('/api/auth/login', credentials)
  return data
}

export const signUp = async (details) => {
  const { data } = await api.post('/api/auth/register', details)
  return data
}

export const refreshSession = async () => {
  const { data } = await api.post('/api/auth/refresh')
  return data.accessToken
}

export const fetchProfile = async (accessToken) => {
  const { data } = await api.get('/api/auth/me', {
    headers: { Authorization: `Bearer ${accessToken}` },
  })
  return data.user
}

export const endSession = () => api.post('/api/auth/logout')
