import { Box, Typography, Button, Grid, Container } from '@mui/material'
import { Link } from 'react-router-dom'
import BookCard from '../components/BookCard'

const BOOKS = [
  { id: 1, title: 'El nombre del viento',   author: 'Patrick Rothfuss',         price: 22, genre: 'Fantasía' },
  { id: 2, title: 'Sapiens',                author: 'Yuval Noah Harari',        price: 18, genre: 'Historia' },
  { id: 3, title: '1984',                   author: 'George Orwell',            price: 14, genre: 'Distopía' },
  { id: 4, title: 'Dune',                   author: 'Frank Herbert',            price: 20, genre: 'Sci-Fi' },
  { id: 5, title: 'Cien años de soledad',   author: 'Gabriel García Márquez',   price: 16, genre: 'Realismo mágico' },
  { id: 6, title: 'El principito',          author: 'Antoine de Saint-Exupéry', price: 12, genre: 'Clásico' },
  { id: 7, title: 'Ficciones',              author: 'Jorge Luis Borges',        price: 15, genre: 'Cuentos' },
  { id: 8, title: 'Crimen y castigo',       author: 'Fiódor Dostoievski',       price: 17, genre: 'Clásico' },
]

const CATEGORIAS = ['Todos', 'Fantasía', 'Clásico', 'Sci-Fi', 'Historia', 'Distopía', 'Cuentos']

const STATS = [
  { valor: '+12.000', label: 'títulos disponibles' },
  { valor: '+4.800',  label: 'lectores activos' },
  { valor: '98%',     label: 'entregas a tiempo' },
  { valor: '15 años', label: 'en el mercado' },
]

const EDITORIALES = ['Alfaguara', 'Anagrama', 'Planeta', 'Tusquets', 'Salamandra', 'Debolsillo']

const C = {
  bg:        '#f0f4f8',
  bgDeep:    '#e8eef5',
  navy:      '#1a3a5c',
  navyMid:   '#2a5298',
  blue:      '#3b6cc9',
  blueLight: '#6b9fd4',
  teal:      '#4db8a0',
  tealLight: '#7dd4c0',
  text:      '#1a2a3a',
  textMid:   '#3a5068',
  textSoft:  '#6b8299',
}

export default function Landing({ onAddToCart, onToggleFavorite }) {
  return (
    <Box sx={{ background: C.bg, minHeight: '100vh' }}>

      {/* HERO */}
      <Box
        sx={{
          minHeight: '88vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          px: 2,
          background: `linear-gradient(160deg, rgba(26,58,92,0.06) 0%, rgba(75,184,160,0.08) 100%)`,
        }}
      >
        <Typography sx={{ fontSize: '0.6rem', letterSpacing: '0.32em', color: C.teal, mb: 2, fontWeight: 500 }}>
          LIBRERÍA INDEPENDIENTE — COLOMBIA
        </Typography>
        <Typography
          sx={{
            fontFamily: 'Cormorant Garamond, serif',
            fontWeight: 600,
            fontSize: { xs: '2.6rem', md: '4.2rem' },
            lineHeight: 1.1,
            color: C.navy,
            maxWidth: 720,
            mb: 2,
          }}
        >
          Libros que merecen{' '}
          <Box component="span" sx={{ color: C.blue, fontStyle: 'italic' }}>
            tu tiempo.
          </Box>
        </Typography>
        <Typography sx={{ fontSize: '0.95rem', lineHeight: 1.85, color: C.textMid, maxWidth: 460, mb: 5 }}>
          Selección cuidadosa de títulos para cada tipo de lector.
          Encuentra tu próxima lectura.
        </Typography>

        {/* Botones hero — no modificar */}
        <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', justifyContent: 'center' }}>
          <Button
            sx={{
              fontSize: '0.72rem', letterSpacing: '0.14em',
              color: C.navy, border: `1px solid ${C.navy}`,
              borderRadius: 0, px: 3.5, py: 1.1,
              '&:hover': { background: C.navy, color: '#fff' },
            }}
          >
            VER CATÁLOGO
          </Button>
          <Button
            component={Link}
            to="/rickandmorty"
            sx={{
              fontSize: '0.72rem', letterSpacing: '0.14em',
              color: '#fff', background: C.blue,
              borderRadius: 0, px: 3.5, py: 1.1,
              '&:hover': { background: C.navyMid },
            }}
          >
            RICK &amp; MORTY API
          </Button>
        </Box>
      </Box>

      {/* STATS */}
      <Box sx={{ background: C.navy, py: 6 }}>
        <Container maxWidth="lg">
          <Grid container justifyContent="center">
            {STATS.map((s) => (
              <Grid item xs={6} md={3} key={s.label} sx={{ textAlign: 'center', py: 2 }}>
                <Typography
                  sx={{
                    fontFamily: 'Cormorant Garamond, serif',
                    fontSize: { xs: '2rem', md: '2.8rem' },
                    fontWeight: 300, color: C.tealLight, lineHeight: 1, mb: 0.5,
                  }}
                >
                  {s.valor}
                </Typography>
                <Typography sx={{ fontSize: '0.68rem', color: 'rgba(255,255,255,0.45)', letterSpacing: '0.08em' }}>
                  {s.label}
                </Typography>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* LIBROS DESTACADOS */}
      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 10 } }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', mb: 5, flexWrap: 'wrap', gap: 2 }}>
          <Box>
            <Typography sx={{ fontSize: '0.6rem', letterSpacing: '0.28em', color: C.teal, mb: 1, fontWeight: 500 }}>
              SELECCIÓN EDITORIAL
            </Typography>
            <Typography
              sx={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 600, fontSize: { xs: '1.8rem', md: '2.4rem' }, color: C.navy }}
            >
              Libros destacados
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
            {CATEGORIAS.map((c) => (
              <Box
                key={c}
                sx={{
                  px: 1.5, py: 0.4, border: `0.5px solid ${C.blueLight}`,
                  fontSize: '0.65rem', color: C.textMid, cursor: 'pointer',
                  letterSpacing: '0.08em', transition: 'all 0.2s',
                  '&:hover': { background: C.blue, color: '#fff', borderColor: C.blue },
                }}
              >
                {c}
              </Box>
            ))}
          </Box>
        </Box>

        <Grid container spacing={3}>
          {BOOKS.map((book) => (
            <Grid item xs={12} sm={6} md={3} key={book.id}>
              <BookCard book={book} onAddToCart={onAddToCart} onToggleFavorite={onToggleFavorite} />
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* CITA */}
      <Box
        sx={{
          background: C.bgDeep,
          borderTop: `1px solid rgba(42,82,152,0.1)`,
          borderBottom: `1px solid rgba(42,82,152,0.1)`,
          py: { xs: 7, md: 10 }, textAlign: 'center', px: 2,
        }}
      >
        <Typography
          sx={{
            fontFamily: 'Cormorant Garamond, serif', fontWeight: 300, fontStyle: 'italic',
            fontSize: { xs: '1.3rem', md: '1.9rem' }, color: C.navyMid,
            maxWidth: 640, mx: 'auto', lineHeight: 1.65, mb: 1.5,
          }}
        >
          "Un libro es un sueño que tienes en tus manos."
        </Typography>
        <Typography sx={{ fontSize: '0.62rem', letterSpacing: '0.22em', color: C.teal, fontWeight: 500 }}>
          NEIL GAIMAN
        </Typography>
      </Box>

      {/* EDITORIALES */}
      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 8 } }}>
        <Typography sx={{ fontSize: '0.6rem', letterSpacing: '0.28em', color: C.textSoft, textAlign: 'center', mb: 5 }}>
          TRABAJAMOS CON LAS MEJORES EDITORIALES
        </Typography>
        <Box sx={{ display: 'flex', justifyContent: 'center', gap: { xs: 3, md: 6 }, flexWrap: 'wrap' }}>
          {EDITORIALES.map((e) => (
            <Typography
              key={e}
              sx={{
                fontFamily: 'Cormorant Garamond, serif',
                fontSize: { xs: '1rem', md: '1.3rem' }, fontWeight: 400,
                color: C.blueLight, letterSpacing: '0.1em', cursor: 'default',
                transition: 'color 0.2s', '&:hover': { color: C.navy },
              }}
            >
              {e}
            </Typography>
          ))}
        </Box>
      </Container>

      {/* BANNER PROMO */}
      <Box
        sx={{
          background: `linear-gradient(135deg, ${C.navyMid} 0%, ${C.navy} 100%)`,
          py: { xs: 6, md: 8 }, textAlign: 'center', px: 2,
          mx: { xs: 2, md: 6 }, mb: { xs: 6, md: 10 },
        }}
      >
        <Typography sx={{ fontSize: '0.6rem', letterSpacing: '0.28em', color: C.tealLight, mb: 1.5 }}>
          OFERTA ESPECIAL
        </Typography>
        <Typography
          sx={{ fontFamily: 'Cormorant Garamond, serif', fontSize: { xs: '1.6rem', md: '2.4rem' }, fontWeight: 300, color: '#fff', mb: 1 }}
        >
          20% de descuento en tu primera compra
        </Typography>
        <Typography sx={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.6)', mb: 3 }}>
          Usa el código{' '}
          <Box component="span" sx={{ color: C.tealLight, letterSpacing: '0.1em', fontWeight: 600 }}>
            LUMEN20
          </Box>{' '}
          al momento de pagar.
        </Typography>
        <Button
          component={Link}
          to="/register"
          sx={{
            fontSize: '0.72rem', letterSpacing: '0.14em', color: C.navy,
            background: C.tealLight, borderRadius: 0, px: 4, py: 1.1,
            fontWeight: 600, '&:hover': { background: C.teal },
          }}
        >
          CREAR CUENTA
        </Button>
      </Box>

      {/* FIN — sin sección duplicada de Rick & Morty aquí */}

    </Box>
  )
}