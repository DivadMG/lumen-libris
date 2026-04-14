import { Container, Typography, Box, Divider, IconButton, Button, Grid } from '@mui/material'
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline'

const C = {
  navy: '#1a3a5c', blue: '#3b6cc9', teal: '#4db8a0',
  bg: '#f0f4f8', text: '#1a2a3a', textSoft: '#6b8299',
  border: 'rgba(42,82,152,0.1)',
}

const COVERS = [
  'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=200&q=70',
  'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=200&q=70',
  'https://images.unsplash.com/photo-1495640452828-3df6795cf69b?w=200&q=70',
  'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=200&q=70',
  'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=200&q=70',
  'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=200&q=70',
  'https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=200&q=70',
  'https://images.unsplash.com/photo-1519682577862-22b62b24e493?w=200&q=70',
]

export default function Cart({ cart, onRemove, onClear, total }) {
  return (
    <Box sx={{ background: C.bg, minHeight: '80vh' }}>
      <Container maxWidth="md" sx={{ py: 8 }}>
        <Typography sx={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 700, fontSize: '2rem', color: C.navy, mb: 0.5 }}>
          Carrito
        </Typography>
        <Typography sx={{ fontSize: '0.82rem', color: C.textSoft, mb: 5 }}>
          {cart.length} {cart.length === 1 ? 'ítem' : 'ítems'}
        </Typography>

        {cart.length === 0 ? (
          <Box sx={{ textAlign: 'center', py: 12, border: `1px solid ${C.border}`, borderRadius: '12px', background: 'rgba(255,255,255,0.7)' }}>
            <Typography sx={{ fontSize: '0.88rem', color: C.textSoft, letterSpacing: '0.05em' }}>
              Tu carrito está vacío.
            </Typography>
          </Box>
        ) : (
          <>
            <Box sx={{ background: 'rgba(255,255,255,0.85)', borderRadius: '12px', border: `1px solid ${C.border}`, overflow: 'hidden', mb: 3 }}>
              {cart.map((book, i) => (
                <Box key={book.id}>
                  <Grid container alignItems="center" sx={{ px: 3, py: 2.5 }} spacing={2}>
                    <Grid item xs={2} sm={1}>
                      <Box
                        component="img"
                        src={book.cover || COVERS[(book.id - 1) % COVERS.length]}
                        alt={book.title}
                        sx={{ width: '100%', borderRadius: '6px', display: 'block', aspectRatio: '2/3', objectFit: 'cover' }}
                      />
                    </Grid>
                    <Grid item xs={6} sm={8}>
                      <Typography sx={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 600, fontSize: '1rem', color: C.navy }}>
                        {book.title}
                      </Typography>
                      <Typography sx={{ fontSize: '0.72rem', color: C.textSoft }}>
                        {book.author} — Cant: {book.qty}
                      </Typography>
                    </Grid>
                    <Grid item xs={2} sm={2} sx={{ textAlign: 'right' }}>
                      <Typography sx={{ fontSize: '0.95rem', fontWeight: 700, color: C.blue }}>
                        ${((book.price || 0) * book.qty).toFixed(2)}
                      </Typography>
                    </Grid>
                    <Grid item xs={2} sm={1} sx={{ textAlign: 'right' }}>
                      <IconButton onClick={() => onRemove(book.id)} size="small" sx={{ color: C.textSoft, '&:hover': { color: '#c0392b' } }}>
                        <DeleteOutlineIcon fontSize="small" />
                      </IconButton>
                    </Grid>
                  </Grid>
                  {i < cart.length - 1 && <Divider sx={{ borderColor: C.border }} />}
                </Box>
              ))}
            </Box>

            {/* Total y acciones */}
            <Box sx={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: 3, flexWrap: 'wrap' }}>
              <Button
                onClick={onClear}
                sx={{ fontSize: '0.72rem', color: C.textSoft, letterSpacing: '0.08em', '&:hover': { color: '#c0392b', background: 'transparent' } }}
              >
                Vaciar carrito
              </Button>
              <Box sx={{ textAlign: 'right' }}>
                <Typography sx={{ fontSize: '0.62rem', letterSpacing: '0.2em', color: C.textSoft }}>TOTAL</Typography>
                <Typography sx={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '2rem', fontWeight: 700, color: C.navy }}>
                  ${total.toFixed(2)}
                </Typography>
              </Box>
              <Button
                sx={{
                  py: 1.4, px: 4,
                  background: `linear-gradient(135deg, ${C.blue} 0%, ${C.navy} 100%)`,
                  color: '#fff', borderRadius: '8px',
                  fontSize: '0.75rem', letterSpacing: '0.12em', fontWeight: 600,
                  '&:hover': { opacity: 0.9 },
                }}
              >
                PAGAR
              </Button>
            </Box>
          </>
        )}
      </Container>
    </Box>
  )
}