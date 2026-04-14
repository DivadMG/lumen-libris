import { useState } from 'react'
import { Box, Typography, TextField, Button, Alert, InputAdornment, IconButton } from '@mui/material'
import { Link, useNavigate } from 'react-router-dom'
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined'
import VisibilityOffOutlinedIcon from '@mui/icons-material/VisibilityOffOutlined'
import { registerUser } from '../services/authApi'

const C = {
  navy: '#1a3a5c', blue: '#3b6cc9', teal: '#4db8a0',
  bg: '#f0f4f8', text: '#1a2a3a', textSoft: '#6b8299',
}

function validate(form) {
  if (!form.name.trim())    return 'El nombre es obligatorio.'
  if (form.name.trim().length < 2) return 'El nombre debe tener al menos 2 caracteres.'
  if (!form.email.trim())   return 'El correo es obligatorio.'
  if (!/\S+@\S+\.\S+/.test(form.email)) return 'El correo no tiene un formato válido.'
  if (!form.password)       return 'La contraseña es obligatoria.'
  if (form.password.length < 6) return 'La contraseña debe tener al menos 6 caracteres.'
  if (form.password !== form.confirm) return 'Las contraseñas no coinciden.'
  return null
}

export default function Register() {
  const navigate = useNavigate()
  const [form, setForm]         = useState({ name: '', email: '', password: '', confirm: '' })
  const [error, setError]       = useState('')
  const [loading, setLoading]   = useState(false)
  const [showPass, setShowPass] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const validationError = validate(form)
    if (validationError) { setError(validationError); return }

    setLoading(true)
    try {
      const { data } = await registerUser(form)
      localStorage.setItem('ll_token', data.token)
      localStorage.setItem('ll_session', JSON.stringify(data.user))
      navigate('/dashboard')
    } catch (err) {
      setError(err.response?.data?.error || 'Error al crear la cuenta.')
    } finally {
      setLoading(false)
    }
  }

  const fieldSx = {
    '& .MuiOutlinedInput-root': {
      borderRadius: '8px', background: C.bg,
      '& fieldset': { borderColor: 'rgba(42,82,152,0.2)' },
      '&:hover fieldset': { borderColor: C.blue },
      '&.Mui-focused fieldset': { borderColor: C.teal, borderWidth: 1.5 },
    },
    '& .MuiInputLabel-root.Mui-focused': { color: C.teal },
    '& .MuiInputLabel-root': { color: C.textSoft },
    '& .MuiInputBase-input': { color: C.text },
  }

  return (
    <Box sx={{ minHeight: '100vh', background: `linear-gradient(135deg, ${C.bg} 0%, #d4e4f0 100%)`, display: 'flex', alignItems: 'center', justifyContent: 'center', px: 2 }}>
      <Box sx={{ display: 'flex', width: '100%', maxWidth: 900, borderRadius: '16px', overflow: 'hidden', boxShadow: '0 20px 60px rgba(26,58,92,0.15)' }}>
        {/* Panel decorativo */}
        <Box sx={{ display: { xs: 'none', md: 'flex' }, flex: 1, flexDirection: 'column', justifyContent: 'center', px: 5, background: `linear-gradient(160deg, #1a7a6a 0%, #2a5298 60%, ${C.navy} 100%)` }}>
          <Typography sx={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '2.2rem', fontWeight: 600, color: '#fff', lineHeight: 1.2, mb: 2 }}>
            Únete a<br />
            <Box component="span" sx={{ color: C.teal, fontStyle: 'italic' }}>Lumen Libris</Box>
          </Typography>
          <Typography sx={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.55)', lineHeight: 1.8 }}>
            Crea tu cuenta gratuita y accede a miles de títulos seleccionados por nuestros editores.
          </Typography>
          <Box sx={{ mt: 4, display: 'flex', gap: 1 }}>
            {['📚 Catálogo exclusivo', '🚚 Envíos rápidos', '💚 Lectura garantizada'].map((item) => (
              <Typography key={item} sx={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.4)', mr: 1 }}>{item}</Typography>
            ))}
          </Box>
        </Box>

        {/* Formulario */}
        <Box component="form" onSubmit={handleSubmit} noValidate sx={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', px: { xs: 3, md: 5 }, py: 5, background: 'rgba(255,255,255,0.92)' }}>
          <Typography sx={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.8rem', fontWeight: 600, color: C.navy, mb: 0.5 }}>
            Crear cuenta
          </Typography>
          <Typography sx={{ fontSize: '0.82rem', color: C.textSoft, mb: 3 }}>
            Completa el formulario para empezar
          </Typography>

          {error && <Alert severity="error" sx={{ mb: 2.5, borderRadius: '8px', fontSize: '0.8rem' }}>{error}</Alert>}

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <TextField label="Nombre completo" name="name" value={form.name} onChange={handleChange} fullWidth sx={fieldSx} />
            <TextField label="Correo electrónico" name="email" type="email" value={form.email} onChange={handleChange} fullWidth sx={fieldSx} />
            <TextField
              label="Contraseña" name="password" type={showPass ? 'text' : 'password'}
              value={form.password} onChange={handleChange} fullWidth sx={fieldSx}
              InputProps={{ endAdornment: (
                <InputAdornment position="end">
                  <IconButton size="small" onClick={() => setShowPass(!showPass)} edge="end" sx={{ color: C.textSoft }}>
                    {showPass ? <VisibilityOffOutlinedIcon fontSize="small" /> : <VisibilityOutlinedIcon fontSize="small" />}
                  </IconButton>
                </InputAdornment>
              )}}
            />
            <TextField label="Confirmar contraseña" name="confirm" type={showPass ? 'text' : 'password'} value={form.confirm} onChange={handleChange} fullWidth sx={fieldSx} />
            <Button type="submit" fullWidth disabled={loading}
              sx={{ mt: 0.5, py: 1.4, background: `linear-gradient(135deg, #1a7a6a 0%, ${C.teal} 100%)`, color: '#fff', borderRadius: '8px', fontSize: '0.78rem', letterSpacing: '0.12em', fontWeight: 600, '&:hover': { background: `linear-gradient(135deg, #155e54 0%, #3aa88e 100%)` }, '&:disabled': { opacity: 0.6 } }}>
              {loading ? 'Creando cuenta...' : 'REGISTRARSE'}
            </Button>
          </Box>

          <Typography sx={{ fontSize: '0.78rem', color: C.textSoft, textAlign: 'center', mt: 3 }}>
            ¿Ya tienes cuenta?{' '}
            <Box component={Link} to="/login" sx={{ color: C.blue, fontWeight: 600, textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>
              Inicia sesión
            </Box>
          </Typography>
        </Box>
      </Box>
    </Box>
  )
}