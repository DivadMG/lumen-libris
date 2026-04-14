const SESSION_KEY = 'll_session'

export function saveSession(user) {
  const { password: _, ...safe } = { password: undefined, ...user }
  localStorage.setItem(SESSION_KEY, JSON.stringify(safe))
}

export function getSession() {
  const raw = localStorage.getItem(SESSION_KEY)
  return raw ? JSON.parse(raw) : null
}

export function clearSession() {
  localStorage.removeItem(SESSION_KEY)
  localStorage.removeItem('ll_token')
}