import { useState } from 'react'

export function useCart() {
  const [cart, setCart] = useState([])

  const addToCart = (book) => {
    setCart((prev) => {
      const exists = prev.find((b) => b.id === book.id)
      if (exists) return prev.map((b) => b.id === book.id ? { ...b, qty: b.qty + 1 } : b)
      return [...prev, { ...book, qty: 1 }]
    })
  }

  const removeFromCart = (id) => setCart((prev) => prev.filter((b) => b.id !== id))

  const clearCart = () => setCart([])

  const total = cart.reduce((sum, b) => sum + (b.price || 0) * b.qty, 0)

  return { cart, addToCart, removeFromCart, clearCart, total }
}