import dotenv from 'dotenv'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const __dirname = dirname(fileURLToPath(import.meta.url))
dotenv.config({ path: join(__dirname, '../.env') })

import express from 'express'
import cors from 'cors'
import { connectDB } from './Db.js'
import { authRouter } from './routes/Auth.js'
import { usersRouter } from './routes/users.js'

const app  = express()
const PORT = process.env.PORT || 3001

app.use(cors({ origin: 'http://localhost:5173' }))
app.use(express.json())

app.use('/api/auth',  authRouter)
app.use('/api/users', usersRouter)

app.get('/api/health', (_, res) => res.json({ ok: true }))

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Lumen Libris API corriendo en http://localhost:${PORT}`)
  })
})