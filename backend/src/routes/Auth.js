import { Router } from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { User } from '../models/User.js'

const router  = Router()
const SECRET  = process.env.JWT_SECRET || 'lumen_secret_2024'
const MAX_USERS = 20

router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body
    if (!name?.trim() || !email?.trim() || !password)
      return res.status(400).json({ error: 'Todos los campos son obligatorios.' })
    if (!/\S+@\S+\.\S+/.test(email))
      return res.status(400).json({ error: 'Correo con formato inválido.' })
    if (password.length < 6)
      return res.status(400).json({ error: 'La contraseña debe tener al menos 6 caracteres.' })

    const count = await User.countDocuments()
    if (count >= MAX_USERS)
      return res.status(400).json({ error: 'Límite de 20 usuarios alcanzado.' })

    const exists = await User.findOne({ email: email.toLowerCase() })
    if (exists)
      return res.status(400).json({ error: 'Este correo ya está registrado.' })

    const user = await User.create({
      id:        `u_${Date.now()}`,
      name:      name.trim(),
      email:     email.toLowerCase(),
      password:  await bcrypt.hash(password, 10),
      role:      'USER',
      active:    true,
      createdAt: new Date().toISOString().split('T')[0],
      purchases: [],
    })

    const token = jwt.sign({ id: user.id, role: user.role }, SECRET, { expiresIn: '7d' })
    const { password: _, ...safe } = user.toObject()
    res.status(201).json({ token, user: safe })
  } catch (err) {
    console.error('Register error:', err)
    res.status(500).json({ error: 'Error interno al registrar usuario.' })
  }
})

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body
    if (!email?.trim() || !password)
      return res.status(400).json({ error: 'Correo y contraseña son obligatorios.' })

    const user = await User.findOne({ email: email.toLowerCase() })
    if (!user)        return res.status(401).json({ error: 'Credenciales incorrectas.' })
    if (!user.active) return res.status(401).json({ error: 'Cuenta desactivada.' })

    const match = await bcrypt.compare(password, user.password)
    if (!match) return res.status(401).json({ error: 'Credenciales incorrectas.' })

    const token = jwt.sign({ id: user.id, role: user.role }, SECRET, { expiresIn: '7d' })
    const { password: _, ...safe } = user.toObject()
    res.json({ token, user: safe })
  } catch (err) {
    console.error('Login error:', err)
    res.status(500).json({ error: 'Error interno al iniciar sesión.' })
  }
})

export { router as authRouter }