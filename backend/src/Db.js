import mongoose from 'mongoose'
import bcrypt from 'bcryptjs'
import { User } from './models/User.js'

export async function connectDB() {
  await mongoose.connect(process.env.MONGODB_URI, {
    family: 4
  })
  console.log('Conectado a MongoDB Atlas')
  await seedAdmin()
}

async function seedAdmin() {
  const exists = await User.findOne({ email: 'david@lumen.com' })
  if (exists) return
  await User.create({
    id:        'user_david',
    name:      'David',
    email:     'david@lumen.com',
    password:  await bcrypt.hash('David2024', 10),
    role:      'ADM',
    active:    true,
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
  })
  console.log('Usuario admin David creado')
}