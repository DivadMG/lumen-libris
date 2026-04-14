import dotenv from 'dotenv'
dotenv.config()

import express from 'express'
import cors from 'cors'
import { connectDB } from './Db.js'
import { authRouter } from './routes/Auth.js'
import { usersRouter } from './routes/Users.js'

const app = express()

app.use(cors({ origin: '*' }))
app.use(express.json())

app.use('/api/auth',  authRouter)
app.use('/api/users', usersRouter)
app.get('/api/health', (_, res) => res.json({ ok: true }))

connectDB().catch((err) => console.error('MongoDB connection error:', err))

const PORT = process.env.PORT || 3001
if (process.env.NODE_ENV !== 'production') {
  app.listen(PORT, () => {
    console.log(`Lumen Libris API corriendo en http://localhost:${PORT}`)
  })
}

export default app