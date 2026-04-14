import axios from 'axios'

// Instancia apuntando al backend Express
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3001/api',
  headers: { 'Content-Type': 'application/json' },
})

// Adjunta el token JWT en cada request si existe
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('ll_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

export const loginUser    = (data) => api.post('/auth/login', data)
export const registerUser = (data) => api.post('/auth/register', data)
export const getMyProfile = ()     => api.get('/users/me')
export const updateMyProfile = (data) => api.put('/users/me', data)

export default api