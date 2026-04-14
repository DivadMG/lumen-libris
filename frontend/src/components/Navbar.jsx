import { AppBar, Toolbar, Typography, Box, IconButton, Badge, Button } from '@mui/material'
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder'
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined'
import { Link } from 'react-router-dom'
import { getSession, clearSession } from '../utils/authStorage'

const C = {
  navy:      '#1a3a5c',
  blue:      '#3b6cc9',
  teal:      '#4db8a0',
  textSoft:  '#6b8299',
  border:    'rgba(26,58,92,0.1)',
}

export default function Navbar({ cartCount }) {
  const session  = getSession()
  const isLogged = !!session

  const handleLogout = () => {
    clearSession()
    window.location.href = '/'
  }

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        background: 'rgba(247,244,239,0.95)',
        backdropFilter: 'blur(12px)',
        borderBottom: `1px solid ${C.border}`,
        color: C.navy,
      }}
    >
      <Toolbar
        sx={{
          maxWidth: 1200,
          width: '100%',
          mx: 'auto',
          px: { xs: 2, md: 4 },
          minHeight: '64px !important',
          justifyContent: 'space-between',
        }}
      >
        {/* Logo */}
        <Typography
          component={Link}
          to="/"
          sx={{
            fontFamily: 'Cormorant Garamond, serif',
            fontWeight: 700,
            fontSize: '1.45rem',
            letterSpacing: '0.18em',
            color: C.navy,
            textDecoration: 'none',
          }}
        >
          Lumen{' '}
          <Box component="span" sx={{ color: C.teal }}>Libris</Box>
        </Typography>

        {/* Centro: links */}
        <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 1, alignItems: 'center' }}>
          <Button
            component={Link}
            to="/"
            sx={{ color: C.textSoft, fontSize: '0.72rem', letterSpacing: '0.08em', '&:hover': { color: C.navy, background: 'transparent' } }}
          >
            Inicio
          </Button>
          <Button
            component={Link}
            to="/rickandmorty"
            sx={{
              fontSize: '0.72rem',
              letterSpacing: '0.08em',
              color: C.blue,
              border: `1px solid rgba(59,108,201,0.3)`,
              borderRadius: '6px',
              px: 1.8,
              py: 0.5,
              '&:hover': { background: 'rgba(59,108,201,0.06)', borderColor: C.blue },
            }}
          >
            Rick &amp; Morty
          </Button>
        </Box>

        {/* Derecha: iconos y acceso */}
        <Box sx={{ display: 'flex', gap: 0.5, alignItems: 'center' }}>
          <IconButton
            component={Link}
            to="/favorites"
            size="small"
            sx={{ color: C.textSoft, '&:hover': { color: C.navy } }}
          >
            <FavoriteBorderIcon sx={{ fontSize: 20 }} />
          </IconButton>

          <IconButton
            component={Link}
            to="/cart"
            size="small"
            sx={{ color: C.textSoft, '&:hover': { color: C.navy } }}
          >
            <Badge
              badgeContent={cartCount}
              sx={{
                '& .MuiBadge-badge': {
                  background: C.teal,
                  color: '#fff',
                  fontSize: '0.55rem',
                  minWidth: 16,
                  height: 16,
                },
              }}
            >
              <ShoppingCartOutlinedIcon sx={{ fontSize: 20 }} />
            </Badge>
          </IconButton>

          {isLogged ? (
            <>
              <Button
                component={Link}
                to="/dashboard"
                sx={{
                  ml: 1,
                  fontSize: '0.7rem',
                  letterSpacing: '0.06em',
                  color: C.navy,
                  border: `1px solid ${C.border}`,
                  borderRadius: '6px',
                  px: 1.8,
                  py: 0.5,
                  '&:hover': { background: 'rgba(26,58,92,0.05)' },
                }}
              >
                {session.name}
              </Button>
              <Button
                onClick={handleLogout}
                sx={{
                  fontSize: '0.68rem',
                  color: C.textSoft,
                  '&:hover': { color: C.navy, background: 'transparent' },
                }}
              >
                Salir
              </Button>
            </>
          ) : (
            <Button
              component={Link}
              to="/login"
              sx={{
                ml: 1,
                fontSize: '0.7rem',
                letterSpacing: '0.08em',
                color: '#fff',
                background: C.navy,
                borderRadius: '6px',
                px: 2,
                py: 0.6,
                '&:hover': { background: C.blue },
              }}
            >
              Entrar
            </Button>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  )
}