import mongoose from 'mongoose'

const purchaseSchema = new mongoose.Schema({
  id:    String,
  title: String,
  price: Number,
  date:  String,
  qty:   Number,
})

const userSchema = new mongoose.Schema({
  id:        { type: String, unique: true },
  name:      { type: String, required: true },
  email:     { type: String, required: true, unique: true },
  password:  { type: String, required: true },
  role:      { type: String, default: 'USER' },
  active:    { type: Boolean, default: true },
  createdAt: { type: String },
  purchases: [purchaseSchema],
})

export const User = mongoose.model('User', userSchema)