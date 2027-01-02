import axios from 'axios'

const configuredBaseUrl = import.meta.env.VITE_API_URL?.replace(/\/$/, '')
const baseURL = configuredBaseUrl?.replace(/\/api$/, '') || '/'

const api = axios.create({
  baseURL,
  withCredentials: true,
})

export default api
