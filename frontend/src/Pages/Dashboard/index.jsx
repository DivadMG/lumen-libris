import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Box, Typography, Grid, Avatar, Divider,
  Button, TextField, Alert, Switch, FormControlLabel,
} from '@mui/material'
import BookOutlinedIcon       from '@mui/icons-material/BookOutlined'
import PersonOutlineIcon      from '@mui/icons-material/PersonOutline'
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined'
import LogoutIcon             from '@mui/icons-material/Logout'
import EditOutlinedIcon       from '@mui/icons-material/EditOutlined'
import BarChartIcon           from '@mui/icons-material/BarChart'
import { getSession, clearSession, saveSession } from '../../utils/authStorage'
import { updateMyProfile } from '../../services/authApi'

const C = {
  navy: '#1a3a5c', navyMid: '#2a5298', blue: '#3b6cc9', blueLight: '#6b9fd4',
  teal: '#4db8a0', tealLight: '#7dd4c0',
  bg: '#f0f4f8', bgDeep: '#e8eef5', white: 'rgba(255,255,255,0.92)',
  text: '#1a2a3a', textMid: '#3a5068', textSoft: '#6b8299',
  border: 'rgba(42,82,152,0.12)',
}

function getPurchaseStats(purchases = []) {
  const byMonth  = {}
  let totalSpent = 0
  let totalBooks = 0

  purchases.forEach((p) => {
    const d     = new Date(p.date)
    const key   = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
    const label = d.toLocaleDateString('es-CO', { month: 'short', year: 'numeric' })
    const qty   = p.qty || 1
    const cost  = p.price * qty

    if (!byMonth[key]) byMonth[key] = { label, books: 0, spent: 0 }
    byMonth[key].books += qty
    byMonth[key].spent += cost
    totalSpent         += cost
    totalBooks         += qty
  })

  const months = Object.values(byMonth).slice(-6)
  return { months, totalSpent, totalBooks }
}

function BarChart({ months }) {
  if (!months.length) return (
    <Typography sx={{ color: C.textSoft, fontSize: '0.82rem' }}>Sin datos de compras.</Typography>
  )
  const max = Math.max(...months.map((m) => m.books), 1)

  return (
    <Box sx={{ display: 'flex', alignItems: 'flex-end', gap: 1.5, height: 100, mt: 1 }}>
      {months.map((m) => (
        <Box key={m.label} sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1, gap: 0.5 }}>
          <Typography sx={{ fontSize: '0.65rem', color: C.teal, fontWeight: 600 }}>{m.books}</Typography>
          <Box
            sx={{
              width: '100%',
              height: `${(m.books / max) * 72}px`,
              background: `linear-gradient(180deg, ${C.teal} 0%, ${C.blueLight} 100%)`,
              borderRadius: '4px 4px 0 0',
              minHeight: 4,
              transition: 'height 0.4s ease',
            }}
          />
          <Typography sx={{ fontSize: '0.6rem', color: C.textSoft }}>{m.label}</Typography>
        </Box>
      ))}
    </Box>
  )
}

function StatCard({ icon, label, value, sub, color }) {
  return (
    <Box
      sx={{
        background: C.white, border: `1px solid ${C.border}`,
        borderRadius: '12px', p: 2.5, display: 'flex', gap: 2, alignItems: 'center',
        boxShadow: '0 2px 12px rgba(26,58,92,0.06)',
      }}
    >
      <Box sx={{ width: 44, height: 44, borderRadius: '10px', background: color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {icon}
      </Box>
      <Box>
        <Typography sx={{ fontSize: '0.68rem', color: C.textSoft, letterSpacing: '0.06em' }}>{label}</Typography>
        <Typography sx={{ fontSize: '1.3rem', fontWeight: 700, color: C.navy, lineHeight: 1.2 }}>{value}</Typography>
        {sub && <Typography sx={{ fontSize: '0.65rem', color: C.textSoft }}>{sub}</Typography>}
      </Box>
    </Box>
  )
}

function DashboardHome({ user }) {
  const { months, totalSpent, totalBooks } = getPurchaseStats(user.purchases)
  const avgPerMonth = months.length ? (totalBooks / months.length).toFixed(1) : 0

  return (
    <Box>
      <Typography sx={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.8rem', fontWeight: 600, color: C.navy, mb: 0.5 }}>
        Hola, {user.name}
      </Typography>
      <Typography sx={{ fontSize: '0.82rem', color: C.textSoft, mb: 4 }}>
        {user.role === 'ADM' ? 'Panel de administrador' : 'Tu resumen de lectura'}
      </Typography>

      <Grid container spacing={2.5} mb={4}>
        <Grid item xs={12} sm={4}>
          <StatCard
            icon={<BookOutlinedIcon sx={{ color: '#fff', fontSize: 22 }} />}
            label="LIBROS COMPRADOS"
            value={totalBooks}
            sub={`~${avgPerMonth}/mes`}
            color={`linear-gradient(135deg, ${C.blue}, ${C.navy})`}
          />
        </Grid>
        <Grid item xs={12} sm={4}>
          <StatCard
            icon={<ShoppingBagOutlinedIcon sx={{ color: '#fff', fontSize: 22 }} />}
            label="GASTO TOTAL"
            value={`$${totalSpent.toLocaleString()}`}
            sub="Todas las compras"
            color={`linear-gradient(135deg, ${C.teal}, #1a7a6a)`}
          />
        </Grid>
        <Grid item xs={12} sm={4}>
          <StatCard
            icon={<BarChartIcon sx={{ color: '#fff', fontSize: 22 }} />}
            label="MESES ACTIVO"
            value={months.length}
            sub="Meses con compras"
            color="linear-gradient(135deg, #8b5cf6, #6d28d9)"
          />
        </Grid>
      </Grid>

      <Box sx={{ background: C.white, border: `1px solid ${C.border}`, borderRadius: '12px', p: 3, mb: 3, boxShadow: '0 2px 12px rgba(26,58,92,0.06)' }}>
        <Typography sx={{ fontSize: '0.72rem', letterSpacing: '0.12em', color: C.textSoft, mb: 2 }}>
          LIBROS COMPRADOS POR MES
        </Typography>
        <BarChart months={months} />
      </Box>

      <Box sx={{ background: C.white, border: `1px solid ${C.border}`, borderRadius: '12px', p: 3, boxShadow: '0 2px 12px rgba(26,58,92,0.06)' }}>
        <Typography sx={{ fontSize: '0.72rem', letterSpacing: '0.12em', color: C.textSoft, mb: 2 }}>
          ÚLTIMAS COMPRAS
        </Typography>
        {(user.purchases || []).length === 0 && (
          <Typography sx={{ fontSize: '0.82rem', color: C.textSoft }}>Sin compras registradas.</Typography>
        )}
        {(user.purchases || []).slice(-5).reverse().map((p) => (
          <Box key={p.id} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', py: 1.2, borderBottom: `0.5px solid ${C.border}` }}>
            <Box>
              <Typography sx={{ fontSize: '0.85rem', color: C.text, fontWeight: 500 }}>{p.title}</Typography>
              <Typography sx={{ fontSize: '0.7rem', color: C.textSoft }}>{p.date} · Cant: {p.qty || 1}</Typography>
            </Box>
            <Typography sx={{ fontSize: '0.88rem', color: C.blue, fontWeight: 600 }}>
              ${(p.price * (p.qty || 1)).toLocaleString()}
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>
  )
}

function EditProfile({ user, onUpdate }) {
  const [form, setForm]       = useState({ name: user.name, email: user.email })
  const [success, setSuccess] = useState(false)
  const [error, setError]     = useState('')
  const [loading, setLoading] = useState(false)

  const fieldSx = {
    '& .MuiOutlinedInput-root': {
      borderRadius: '8px', background: C.bg,
      '& fieldset': { borderColor: C.border },
      '&:hover fieldset': { borderColor: C.blue },
      '&.Mui-focused fieldset': { borderColor: C.teal, borderWidth: 1.5 },
    },
    '& .MuiInputLabel-root.Mui-focused': { color: C.teal },
    '& .MuiInputLabel-root': { color: C.textSoft },
    '& .MuiInputBase-input': { color: C.text },
  }

  const handleSave = async (e) => {
    e.preventDefault()
    if (!form.name.trim() || form.name.trim().length < 2) {
      setError('El nombre debe tener al menos 2 caracteres.')
      return
    }
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) {
      setError('Correo inválido.')
      return
    }
    setLoading(true)
    setError('')
    try {
      const { data } = await updateMyProfile({
        name:  form.name.trim(),
        email: form.email.toLowerCase(),
      })
      saveSession(data)
      onUpdate(data)
      setSuccess(true)
      setTimeout(() => setSuccess(false), 3000)
    } catch (err) {
      setError(err.response?.data?.error || 'No se pudo actualizar el perfil.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Box>
      <Typography sx={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.8rem', fontWeight: 600, color: C.navy, mb: 3 }}>
        Editar perfil
      </Typography>
      <Box component="form" onSubmit={handleSave} noValidate sx={{ maxWidth: 480 }}>
        {success && <Alert severity="success" sx={{ mb: 2.5, borderRadius: '8px' }}>Perfil actualizado correctamente.</Alert>}
        {error   && <Alert severity="error"   sx={{ mb: 2.5, borderRadius: '8px' }}>{error}</Alert>}

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
          <TextField
            label="Nombre completo"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            fullWidth sx={fieldSx}
          />
          <TextField
            label="Correo electrónico"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            fullWidth sx={fieldSx}
          />
          <Box sx={{ background: C.bgDeep, borderRadius: '8px', p: 2, border: `1px solid ${C.border}` }}>
            <Typography sx={{ fontSize: '0.75rem', color: C.textSoft }}>
              Rol: <Box component="span" sx={{ color: C.blue, fontWeight: 600 }}>{user.role}</Box>
              {' · '}Miembro desde: <Box component="span" sx={{ color: C.textMid }}>{user.createdAt}</Box>
            </Typography>
          </Box>
          <Button
            type="submit"
            disabled={loading}
            sx={{
              py: 1.3,
              background: `linear-gradient(135deg, ${C.blue} 0%, ${C.navy} 100%)`,
              color: '#fff', borderRadius: '8px',
              fontSize: '0.78rem', letterSpacing: '0.1em', fontWeight: 600,
              '&:hover': { opacity: 0.9 },
              '&:disabled': { opacity: 0.6 },
            }}
          >
            {loading ? 'Guardando...' : 'GUARDAR CAMBIOS'}
          </Button>
        </Box>
      </Box>
    </Box>
  )
}

function AccountSettings({ user, onUpdate }) {
  const [active, setActive] = useState(user.active !== false)
  const [saved, setSaved]   = useState(false)
  const [loading, setLoading] = useState(false)

  const handleToggle = async () => {
    const next = !active
    setLoading(true)
    try {
      const { data } = await updateMyProfile({ active: next })
      setActive(next)
      saveSession(data)
      onUpdate(data)
      setSaved(true)
      setTimeout(() => setSaved(false), 2500)
    } catch {
      // si falla, revertir el toggle
    } finally {
      setLoading(false)
    }
  }

  return (
    <Box>
      <Typography sx={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.8rem', fontWeight: 600, color: C.navy, mb: 3 }}>
        Configuración de cuenta
      </Typography>

      {saved && <Alert severity="info" sx={{ mb: 3, borderRadius: '8px' }}>Estado de cuenta actualizado.</Alert>}

      <Box sx={{ background: C.white, border: `1px solid ${C.border}`, borderRadius: '12px', p: 3, maxWidth: 480, boxShadow: '0 2px 12px rgba(26,58,92,0.06)' }}>
        <Typography sx={{ fontSize: '0.72rem', letterSpacing: '0.1em', color: C.textSoft, mb: 2 }}>
          ESTADO DE LA CUENTA
        </Typography>

        <FormControlLabel
          control={
            <Switch
              checked={active}
              onChange={handleToggle}
              disabled={loading}
              sx={{
                '& .MuiSwitch-switchBase.Mui-checked': { color: C.teal },
                '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { backgroundColor: C.teal },
              }}
            />
          }
          label={
            <Box>
              <Typography sx={{ fontSize: '0.88rem', color: C.text, fontWeight: 500 }}>Cuenta activa</Typography>
              <Typography sx={{ fontSize: '0.72rem', color: C.textSoft }}>
                {active
                  ? 'Tu cuenta está activa y puedes acceder normalmente.'
                  : 'Cuenta desactivada. No podrás iniciar sesión.'}
              </Typography>
            </Box>
          }
        />

        <Divider sx={{ my: 2.5, borderColor: C.border }} />

        <Box sx={{ background: C.bgDeep, borderRadius: '8px', p: 2 }}>
          <Typography sx={{ fontSize: '0.75rem', color: C.textSoft, lineHeight: 1.7 }}>
            La eliminación de cuentas no está disponible por políticas de la plataforma.
            Si deseas dejar de usar el servicio, puedes desactivar tu cuenta.
          </Typography>
        </Box>
      </Box>
    </Box>
  )
}

function SideItem({ icon, label, active, onClick }) {
  return (
    <Box
      onClick={onClick}
      sx={{
        display: 'flex', alignItems: 'center', gap: 1.5,
        px: 2, py: 1.4, borderRadius: '8px', cursor: 'pointer',
        background: active ? 'rgba(75,184,160,0.12)' : 'transparent',
        borderLeft: active ? `3px solid ${C.teal}` : '3px solid transparent',
        transition: 'all 0.2s',
        '&:hover': { background: 'rgba(59,108,201,0.08)' },
      }}
    >
      <Box sx={{ color: active ? C.teal : C.textSoft, display: 'flex' }}>{icon}</Box>
      <Typography sx={{ fontSize: '0.82rem', color: active ? C.navy : C.textMid, fontWeight: active ? 600 : 400 }}>
        {label}
      </Typography>
    </Box>
  )
}

export default function Dashboard() {
  const navigate            = useNavigate()
  const [user, setUser]     = useState(null)
  const [view, setView]     = useState('dashboard')

  useEffect(() => {
    const session = getSession()
    if (!session) { navigate('/login'); return }
    setUser(session)
  }, [navigate])

  const handleLogout = () => {
    clearSession()
    navigate('/')
  }

  const handleUpdate = (updated) => setUser(updated)

  if (!user) return null

  return (
    <Box sx={{ minHeight: '100vh', background: C.bg, display: 'flex' }}>

      {/* SIDEBAR */}
      <Box
        sx={{
          width: 240, flexShrink: 0,
          background: 'rgba(255,255,255,0.88)',
          borderRight: `1px solid ${C.border}`,
          display: 'flex', flexDirection: 'column',
          position: 'sticky', top: 0, height: '100vh',
          boxShadow: '2px 0 16px rgba(26,58,92,0.06)',
        }}
      >
        <Box sx={{ px: 3, pt: 3.5, pb: 2.5, borderBottom: `1px solid ${C.border}` }}>
          <Typography sx={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.4rem', fontWeight: 700, color: C.navy, letterSpacing: '0.1em' }}>
            Lumen<Box component="span" sx={{ color: C.teal }}> Libris</Box>
          </Typography>
          <Typography sx={{ fontSize: '0.65rem', color: C.textSoft, mt: 0.2 }}>Panel de usuario</Typography>
        </Box>

        <Box sx={{ px: 3, py: 2.5, display: 'flex', alignItems: 'center', gap: 1.5, borderBottom: `1px solid ${C.border}` }}>
          <Avatar sx={{ width: 38, height: 38, background: `linear-gradient(135deg, ${C.blue}, ${C.navy})`, fontSize: '0.9rem', fontWeight: 700 }}>
            {user.name[0].toUpperCase()}
          </Avatar>
          <Box sx={{ overflow: 'hidden' }}>
            <Typography sx={{ fontSize: '0.85rem', fontWeight: 600, color: C.navy, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {user.name}
            </Typography>
            <Typography sx={{ fontSize: '0.65rem', color: user.role === 'ADM' ? C.teal : C.textSoft, fontWeight: user.role === 'ADM' ? 600 : 400 }}>
              {user.role}
            </Typography>
          </Box>
        </Box>

        <Box sx={{ flex: 1, px: 1.5, py: 2, display: 'flex', flexDirection: 'column', gap: 0.5 }}>
          <SideItem icon={<BarChartIcon fontSize="small" />}     label="Dashboard"     active={view === 'dashboard'} onClick={() => setView('dashboard')} />
          <SideItem icon={<EditOutlinedIcon fontSize="small" />}  label="Mi perfil"     active={view === 'perfil'}    onClick={() => setView('perfil')} />
          <SideItem icon={<PersonOutlineIcon fontSize="small" />} label="Mi cuenta"     active={view === 'cuenta'}    onClick={() => setView('cuenta')} />
        </Box>

        <Box sx={{ px: 1.5, py: 2, borderTop: `1px solid ${C.border}` }}>
          <SideItem icon={<LogoutIcon fontSize="small" />} label="Cerrar sesión" active={false} onClick={handleLogout} />
        </Box>
      </Box>

      {/* CONTENIDO */}
      <Box sx={{ flex: 1, p: { xs: 3, md: 5 }, overflowY: 'auto' }}>
        {view === 'dashboard' && <DashboardHome user={user} />}
        {view === 'perfil'    && <EditProfile   user={user} onUpdate={handleUpdate} />}
        {view === 'cuenta'    && <AccountSettings user={user} onUpdate={handleUpdate} />}
      </Box>

    </Box>
  )
}