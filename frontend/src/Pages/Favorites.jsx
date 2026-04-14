import { Box, Container, Typography, Grid } from '@mui/material'
import BookCard from '../components/BookCard'

const C = {
  navy: '#1a3a5c', bg: '#f0f4f8',
  textSoft: '#6b8299', border: 'rgba(42,82,152,0.1)',
}

export default function Favorites({ favorites, onAddToCart, onToggleFavorite }) {
  return (
    <Box sx={{ background: C.bg, minHeight: '80vh' }}>
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Typography sx={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 700, fontSize: '2rem', color: C.navy, mb: 0.5 }}>
          Favoritos
        </Typography>
        <Typography sx={{ fontSize: '0.82rem', color: C.textSoft, mb: 5 }}>
          {favorites.length} {favorites.length === 1 ? 'libro guardado' : 'libros guardados'}
        </Typography>

        {favorites.length === 0 ? (
          <Box sx={{ textAlign: 'center', py: 14, border: `1px solid ${C.border}`, borderRadius: '12px', background: 'rgba(255,255,255,0.7)' }}>
            <Typography sx={{ fontSize: '0.88rem', color: C.textSoft, letterSpacing: '0.05em' }}>
              No tienes libros favoritos aún.
            </Typography>
          </Box>
        ) : (
          <Grid container spacing={3}>
            {favorites.map((book) => (
              <Grid item xs={12} sm={6} md={3} key={book.id}>
                <BookCard book={book} onAddToCart={onAddToCart} onToggleFavorite={onToggleFavorite} isFavorite />
              </Grid>
            ))}
          </Grid>
        )}
      </Container>
    </Box>
  )
}