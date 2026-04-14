import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useState } from 'react'
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material'

import Navbar      from './components/Navbar'
import Footer      from './components/Footer'
import Landing     from './Pages/Landing'
import Favorites   from './Pages/Favorites'
import Cart        from './Pages/Cart'
import Login       from './Pages/Login'
import Register    from './Pages/Register'
import Dashboard   from './Pages/Dashboard/index'
import { ApiRyC_Axios } from './api/components/ApiRyC'
import { useCart }  from './hooks/useCart'
import { initUsers } from './utils/authStorage'

// Crea el usuario David (ADM) si no existe aún
initUsers()

const theme = createTheme({
  palette: {
    mode: 'light',
    primary:    { main: '#3b6cc9' },
    secondary:  { main: '#4db8a0' },
    background: { default: '#f0f4f8', paper: 'rgba(255,255,255,0.92)' },
    text:       { primary: '#1a2a3a', secondary: '#6b8299' },
  },
  typography: { fontFamily: "'DM Sans', sans-serif" },
  components: {
    MuiButton: { defaultProps: { disableElevation: true } },
  },
})

export default function App() {
  const { cart, addToCart, removeFromCart, clearCart, total } = useCart()
  const [favorites, setFavorites] = useState([])

  const toggleFavorite = (book) => {
    setFavorites((prev) => {
      const exists = prev.find((b) => b.id === book.id)
      return exists ? prev.filter((b) => b.id !== book.id) : [...prev, book]
    })
  }

  const cartCount = cart.reduce((s, b) => s + b.qty, 0)

  // Wrapper para páginas que usan Navbar + Footer
  const withChrome = (element) => (
    <>
      <Navbar cartCount={cartCount} />
      {element}
      <Footer />
    </>
  )

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <Routes>
          {/* Páginas públicas con Navbar y Footer */}
          <Route path="/"            element={withChrome(<Landing onAddToCart={addToCart} onToggleFavorite={toggleFavorite} />)} />
          <Route path="/favorites"   element={withChrome(<Favorites favorites={favorites} onAddToCart={addToCart} />)} />
          <Route path="/cart"        element={withChrome(<Cart cart={cart} onRemove={removeFromCart} onClear={clearCart} total={total} />)} />
          <Route path="/rickandmorty" element={withChrome(<ApiRyC_Axios />)} />

          {/* Páginas sin Navbar/Footer — pantalla completa */}
          <Route path="/login"      element={<Login />} />
          <Route path="/register"   element={<Register />} />
          <Route path="/dashboard"  element={<Dashboard />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  )
}