import { useState, useEffect } from 'react'
import axios from 'axios'
import { Box, Grid, Typography, CardMedia, Button, Container, TextField } from '@mui/material'

const C = {
  navy: '#1a3a5c', navyMid: '#2a5298', blue: '#3b6cc9',
  teal: '#4db8a0', tealLight: '#7dd4c0', blueLight: '#6b9fd4',
  bg: '#f0f4f8', bgDeep: '#e8eef5',
  text: '#1a2a3a', textSoft: '#6b8299', border: 'rgba(42,82,152,0.12)',
}

export const ApiRyC_Axios = () => {
  const [data, setData]   = useState([])
  const [page, setPage]   = useState(1)
  const [info, setInfo]   = useState({})
  const [query, setQuery] = useState('')

  useEffect(() => {
    const source = axios.CancelToken.source()
    axios
      .get('https://rickandmortyapi.com/api/character', {
        params: { page, name: query || undefined },
        cancelToken: source.token,
      })
      .then(({ data: res }) => {
        setData(res.results || [])
        setInfo(res.info   || {})
      })
      .catch((err) => {
        if (axios.isCancel(err)) return
        if (err.response?.status === 404) { setData([]); setInfo({}); return }
      })
    return () => source.cancel()
  }, [page, query])

  return (
    <Box sx={{ background: C.bgDeep, minHeight: '60vh', py: { xs: 6, md: 10 } }}>
      <Container maxWidth="lg">

        {/* Cabecera */}
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Typography sx={{ fontSize: '0.6rem', letterSpacing: '0.28em', color: C.teal, mb: 1, fontWeight: 500 }}>
            INTEGRACIÓN EXTERNA
          </Typography>
          <Typography
            sx={{
              fontFamily: 'Cormorant Garamond, serif',
              fontWeight: 600,
              fontSize: { xs: '1.9rem', md: '2.8rem' },
              color: C.navy, mb: 1,
            }}
          >
            Rick &amp; Morty API
          </Typography>
          <Typography sx={{ fontSize: '0.85rem', color: C.textSoft, maxWidth: 420, mx: 'auto' }}>
            Explorador de personajes en tiempo real · rickandmortyapi.com
          </Typography>
        </Box>

        {/* Buscador */}
        <Box sx={{ maxWidth: 480, mx: 'auto', mb: 6 }}>
          <TextField
            fullWidth
            variant="standard"
            placeholder="Buscar personaje..."
            value={query}
            onChange={(e) => { setQuery(e.target.value.trim()); setPage(1) }}
            sx={{
              '& .MuiInput-underline:after':  { borderBottomColor: C.teal },
              '& .MuiInput-underline:before': { borderBottomColor: C.border },
              '& .MuiInputBase-input': { color: C.text, fontSize: '0.95rem' },
              '& .MuiInputBase-input::placeholder': { color: C.textSoft },
            }}
          />
        </Box>

        {/* Sin resultados */}
        {data.length === 0 && (
          <Typography sx={{ textAlign: 'center', color: C.textSoft, mt: 6, letterSpacing: '0.05em' }}>
            No se encontraron personajes.
          </Typography>
        )}

        {/* Grid de personajes */}
        <Grid container spacing={2.5}>
          {data.map((char) => (
            <Grid item xs={6} sm={4} md={3} key={char.id}>
              <Box
                sx={{
                  background: 'rgba(255,255,255,0.85)',
                  border: `1px solid ${C.border}`,
                  borderRadius: '8px',
                  overflow: 'hidden',
                  boxShadow: '0 2px 12px rgba(26,58,92,0.06)',
                  transition: 'transform 0.25s, box-shadow 0.25s',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: '0 8px 28px rgba(26,58,92,0.12)',
                  },
                }}
              >
                <CardMedia
                  component="img"
                  image={char.image}
                  alt={char.name}
                  height="190"
                  sx={{ objectFit: 'cover' }}
                />
                <Box sx={{ p: 1.5 }}>
                  <Typography sx={{ fontSize: '0.85rem', fontWeight: 600, color: C.navy, mb: 0.3 }}>
                    {char.name}
                  </Typography>
                  <Typography sx={{ fontSize: '0.7rem', color: C.textSoft }}>
                    {char.gender} · {char.status}
                  </Typography>
                </Box>
              </Box>
            </Grid>
          ))}
        </Grid>

        {/* Paginación */}
        {data.length > 0 && (
          <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 3, mt: 6 }}>
            <Button
              onClick={() => setPage((p) => p - 1)}
              disabled={!info.prev}
              sx={{
                borderRadius: 0,
                border: `1px solid ${C.navy}`,
                color: C.navy, px: 3, fontSize: '0.72rem', letterSpacing: '0.1em',
                '&:hover':    { background: C.navy, color: '#fff' },
                '&:disabled': { borderColor: C.border, color: C.textSoft },
              }}
            >
              Anterior
            </Button>
            <Typography sx={{ fontSize: '0.75rem', color: C.textSoft, letterSpacing: '0.1em' }}>
              Página {page} de {info.pages || '—'}
            </Typography>
            <Button
              onClick={() => setPage((p) => p + 1)}
              disabled={!info.next}
              sx={{
                borderRadius: 0,
                border: `1px solid ${C.navy}`,
                color: C.navy, px: 3, fontSize: '0.72rem', letterSpacing: '0.1em',
                '&:hover':    { background: C.navy, color: '#fff' },
                '&:disabled': { borderColor: C.border, color: C.textSoft },
              }}
            >
              Siguiente
            </Button>
          </Box>
        )}

      </Container>
    </Box>
  )
}