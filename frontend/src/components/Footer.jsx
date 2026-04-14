import { Box, Typography, Grid, Divider } from '@mui/material'
import { Link } from 'react-router-dom'

const C = { navy: '#1a3a5c', blue: '#3b6cc9', teal: '#4db8a0', bg: '#1a3a5c', textSoft: 'rgba(255,255,255,0.45)', border: 'rgba(255,255,255,0.08)' }

const cols = [
  { title: 'Tienda',  links: [{ label: 'Novedades', to: '/' }, { label: 'Más vendidos', to: '/' }, { label: 'Ofertas', to: '/' }] },
  { title: 'Cuenta',  links: [{ label: 'Iniciar sesión', to: '/login' }, { label: 'Registrarse', to: '/register' }, { label: 'Mi dashboard', to: '/dashboard' }] },
  { title: 'Ayuda',   links: [{ label: 'Contacto', to: '/' }, { label: 'Envíos', to: '/' }, { label: 'Devoluciones', to: '/' }] },
]

export default function Footer() {
  return (
    <Box component="footer" sx={{ background: C.bg, pt: 7, pb: 3 }}>
      <Box sx={{ maxWidth: 1200, mx: 'auto', px: { xs: 2, md: 6 } }}>
        <Grid container spacing={5} mb={5}>
          <Grid item xs={12} md={4}>
            <Typography sx={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.6rem', fontWeight: 700, color: '#fff', letterSpacing: '0.15em', mb: 1.5 }}>
              LUMEN <Box component="span" sx={{ color: C.teal }}>LIBRIS</Box>
            </Typography>
            <Typography sx={{ fontSize: '0.8rem', color: C.textSoft, lineHeight: 1.85, maxWidth: 280 }}>
              Librería independiente dedicada a conectar lectores con libros que transforman. Selección cuidadosa, envío rápido, atención real.
            </Typography>
            <Box sx={{ mt: 3, display: 'flex', gap: 1.5 }}>
              {['Ig', 'Tw', 'Fb'].map((s) => (
                <Box key={s} sx={{ width: 32, height: 32, border: `0.5px solid ${C.border}`, borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'border-color 0.2s', '&:hover': { borderColor: C.teal } }}>
                  <Typography sx={{ fontSize: '0.62rem', color: C.textSoft, letterSpacing: '0.05em' }}>{s}</Typography>
                </Box>
              ))}
            </Box>
          </Grid>
          {cols.map((col) => (
            <Grid item xs={6} md={2} key={col.title}>
              <Typography sx={{ fontSize: '0.62rem', letterSpacing: '0.2em', color: C.teal, mb: 2, fontWeight: 600 }}>
                {col.title.toUpperCase()}
              </Typography>
              {col.links.map((l) => (
                <Typography key={l.label} component={Link} to={l.to} sx={{ display: 'block', fontSize: '0.8rem', color: C.textSoft, textDecoration: 'none', mb: 1, transition: 'color 0.2s', '&:hover': { color: '#fff' } }}>
                  {l.label}
                </Typography>
              ))}
            </Grid>
          ))}
          <Grid item xs={12} md={2}>
            <Typography sx={{ fontSize: '0.62rem', letterSpacing: '0.2em', color: C.teal, mb: 2, fontWeight: 600 }}>NEWSLETTER</Typography>
            <Typography sx={{ fontSize: '0.75rem', color: C.textSoft, mb: 1.5, lineHeight: 1.7 }}>Novedades cada semana.</Typography>
            <Box sx={{ display: 'flex', borderBottom: `0.5px solid rgba(255,255,255,0.2)`, pb: 0.5 }}>
              <input
                placeholder="tu@email.com"
                style={{ background: 'transparent', border: 'none', outline: 'none', color: '#fff', fontSize: '0.75rem', flex: 1, fontFamily: 'DM Sans, sans-serif', padding: '4px 0' }}
              />
              <Typography sx={{ fontSize: '0.62rem', letterSpacing: '0.12em', color: C.teal, cursor: 'pointer', alignSelf: 'center', fontWeight: 600 }}>OK</Typography>
            </Box>
          </Grid>
        </Grid>
        <Divider sx={{ borderColor: C.border }} />
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 3, flexWrap: 'wrap', gap: 1 }}>
          <Typography sx={{ fontSize: '0.65rem', color: C.textSoft }}>{new Date().getFullYear()} Lumen Libris. Todos los derechos reservados.</Typography>
          <Typography sx={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.2)' }}>Hecho en Colombia</Typography>
        </Box>
      </Box>
    </Box>
  )
}