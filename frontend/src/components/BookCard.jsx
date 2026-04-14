import { Box, Typography, Button } from '@mui/material'
import { useState } from 'react'

const C = {
  navy: '#1a3a5c', blue: '#3b6cc9', teal: '#4db8a0',
  bg: '#f0f4f8', text: '#1a2a3a', textSoft: '#6b8299', border: 'rgba(42,82,152,0.12)',
}

const COVERS = [
  'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&q=80',
  'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&q=80',
  'https://images.unsplash.com/photo-1495640452828-3df6795cf69b?w=400&q=80',
  'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400&q=80',
  'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400&q=80',
  'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&q=80',
  'https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=400&q=80',
  'https://images.unsplash.com/photo-1519682577862-22b62b24e493?w=400&q=80',
]

export default function BookCard({ book, onAddToCart, onToggleFavorite, isFavorite }) {
  const [fav, setFav] = useState(isFavorite || false)
  const cover = book.cover || COVERS[(book.id - 1) % COVERS.length]

  const handleFav = () => {
    setFav(!fav)
    if (onToggleFavorite) onToggleFavorite(book)
  }

  return (
    <Box
      sx={{
        border: `1px solid ${C.border}`, borderRadius: '10px', overflow: 'hidden',
        background: 'rgba(255,255,255,0.85)',
        boxShadow: '0 2px 12px rgba(26,58,92,0.06)',
        transition: 'transform 0.25s, box-shadow 0.25s',
        '&:hover': { transform: 'translateY(-6px)', boxShadow: '0 12px 32px rgba(26,58,92,0.14)' },
      }}
    >
      <Box sx={{ position: 'relative', overflow: 'hidden' }}>
        <Box
          component="img"
          src={cover}
          alt={book.title}
          sx={{ width: '100%', height: 220, objectFit: 'cover', display: 'block', transition: 'transform 0.4s', '&:hover': { transform: 'scale(1.04)' } }}
        />
        {book.genre && (
          <Box sx={{ position: 'absolute', top: 10, left: 10, px: 1.2, py: 0.3, background: C.teal, borderRadius: '4px' }}>
            <Typography sx={{ fontSize: '0.6rem', color: '#fff', letterSpacing: '0.08em', fontWeight: 600 }}>{book.genre.toUpperCase()}</Typography>
          </Box>
        )}
        <Box
          onClick={handleFav}
          sx={{
            position: 'absolute', top: 8, right: 8, cursor: 'pointer',
            fontSize: '1.1rem', color: fav ? '#e05a5a' : 'rgba(255,255,255,0.8)',
            transition: 'transform 0.2s',
            '&:hover': { transform: 'scale(1.2)' },
            textShadow: '0 1px 4px rgba(0,0,0,0.3)',
          }}
        >
          {fav ? '♥' : '♡'}
        </Box>
      </Box>

      <Box sx={{ p: 2 }}>
        <Typography sx={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1rem', fontWeight: 600, color: C.navy, mb: 0.3, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {book.title}
        </Typography>
        <Typography sx={{ fontSize: '0.7rem', color: C.textSoft, mb: 1.5 }}>{book.author}</Typography>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography sx={{ fontSize: '1rem', color: C.blue, fontWeight: 700 }}>
            {book.price ? `$${book.price}` : 'Gratis'}
          </Typography>
          <Button
            size="small"
            onClick={(e) => { e.stopPropagation(); onAddToCart && onAddToCart(book) }}
            sx={{
              fontSize: '0.62rem', letterSpacing: '0.1em', borderRadius: '6px',
              border: `1px solid ${C.blue}`, color: C.blue, px: 1.5,
              '&:hover': { background: C.blue, color: '#fff' },
            }}
          >
            AÑADIR
          </Button>
        </Box>
      </Box>
    </Box>
  )
}