// Gestión de usuarios en localStorage — límite 20 registros

const USERS_KEY  = 'll_users'
const SESSION_KEY = 'll_session'

// Datos de ejemplo para el usuario ADM por defecto
const DEFAULT_USER = {
  id:       'user_david',
  name:     'David',
  email:    'david@lumen.com',
  password: 'David2024',
  role:     'ADM',
  active:   true,
  createdAt: '2024-01-15',
  purchases: [
    { id: 'p1', title: 'El nombre del viento', price: 22, date: '2025-01-10', qty: 1 },
    { id: 'p2', title: 'Sapiens',              price: 18, date: '2025-01-22', qty: 2 },
    { id: 'p3', title: '1984',                 price: 14, date: '2025-02-05', qty: 1 },
    { id: 'p4', title: 'Dune',                 price: 20, date: '2025-02-18', qty: 1 },
    { id: 'p5', title: 'Ficciones',            price: 15, date: '2025-03-02', qty: 3 },
    { id: 'p6', title: 'Cien años de soledad', price: 16, date: '2025-03-15', qty: 1 },
    { id: 'p7', title: 'El principito',        price: 12, date: '2025-04-01', qty: 2 },
    { id: 'p8', title: 'Crimen y castigo',     price: 17, date: '2025-04-10', qty: 1 },
  ],
}

export function initUsers() {
  const existing = localStorage.getItem(USERS_KEY)
  if (!existing) {
    localStorage.setItem(USERS_KEY, JSON.stringify([DEFAULT_USER]))
  }
}

export function getUsers() {
  const raw = localStorage.getItem(USERS_KEY)
  return raw ? JSON.parse(raw) : [DEFAULT_USER]
}

export function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

export function addUser(userData) {
  const users = getUsers()
  if (users.length >= 20) return { ok: false, error: 'Límite de 20 usuarios alcanzado.' }
  const exists = users.find((u) => u.email === userData.email.toLowerCase())
  if (exists) return { ok: false, error: 'El correo ya está registrado.' }

  const newUser = {
    id:        `user_${Date.now()}`,
    name:      userData.name,
    email:     userData.email.toLowerCase(),
    password:  userData.password,
    role:      'USER',
    active:    true,
    createdAt: new Date().toISOString().split('T')[0],
    purchases: [],
  }
  saveUsers([...users, newUser])
  return { ok: true, user: newUser }
}

export function updateUser(id, changes) {
  const users = getUsers()
  const updated = users.map((u) => u.id === id ? { ...u, ...changes } : u)
  saveUsers(updated)
  // Actualizar sesión si es el usuario activo
  const session = getSession()
  if (session?.id === id) saveSession({ ...session, ...changes })
  return updated.find((u) => u.id === id)
}

export function saveSession(user) {
  // No guardar contraseña en sesión
  const { password: _, ...safe } = user
  localStorage.setItem(SESSION_KEY, JSON.stringify(safe))
}

export function getSession() {
  const raw = localStorage.getItem(SESSION_KEY)
  return raw ? JSON.parse(raw) : null
}

export function clearSession() {
  localStorage.removeItem(SESSION_KEY)
}