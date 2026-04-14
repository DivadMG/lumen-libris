import { Router } from 'express'
import { User } from '../models/User.js'
import { authMiddleware } from '../middleware/auth.js'

const router = Router()
router.use(authMiddleware)

router.get('/me', async (req, res) => {
  try {
    const user = await User.findOne({ id: req.user.id })
    if (!user) return res.status(404).json({ error: 'Usuario no encontrado.' })
    const { password: _, ...safe } = user.toObject()
    res.json(safe)
  } catch (err) {
    console.error('GET /me error:', err)
    res.status(500).json({ error: 'Error interno al obtener usuario.' })
  }
})

router.put('/me', async (req, res) => {
  try {
    const { name, email, active } = req.body
    const user = await User.findOne({ id: req.user.id })
    if (!user) return res.status(404).json({ error: 'Usuario no encontrado.' })

    if (name?.trim())         user.name   = name.trim()
    if (email?.trim())        user.email  = email.toLowerCase()
    if (active !== undefined) user.active = Boolean(active)

    await user.save()
    const { password: _, ...safe } = user.toObject()
    res.json(safe)
  } catch (err) {
    console.error('PUT /me error:', err)
    res.status(500).json({ error: 'Error interno al actualizar usuario.' })
  }
})

export { router as usersRouter }