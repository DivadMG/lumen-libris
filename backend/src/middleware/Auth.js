import jwt from 'jsonwebtoken'
const SECRET = process.env.JWT_SECRET || 'lumen_secret_2024'

export function authMiddleware(req, res, next) {
  const header = req.headers.authorization
  if (!header?.startsWith('Bearer ')) return res.status(401).json({ error: 'No autorizado.' })
  try {
    req.user = jwt.verify(header.split(' ')[1], SECRET)
    next()
  } catch {
    res.status(401).json({ error: 'Token inválido.' })
  }
}