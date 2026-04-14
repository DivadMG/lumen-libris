import { Box, Typography } from '@mui/material'

const IMG = 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=1800&q=90'

export default function Intro() {
  return (
    <Box sx={{
      height: '100vh',
      position: 'relative',
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
    }}>

      <Box
        component="img"
        src={IMG}
        alt="Cosmos"
        sx={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center',
          filter: 'brightness(0.5)',
        }}
      />

      <Box sx={{
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(to bottom, rgba(5,10,18,0.3) 0%, rgba(5,10,18,0.15) 50%, rgba(5,10,18,0.9) 100%)',
      }} />

      <Box sx={{
        position: 'absolute',
        top: '2.2rem',
        width: '100%',
        display: 'flex',
        justifyContent: 'center',
      }}>
        <Typography sx={{
          fontSize: '0.7rem',
          letterSpacing: '0.5em',
          color: 'rgba(255,255,255,0.25)',
          fontWeight: 400,
        }}>
          VOID
        </Typography>
      </Box>

      <Box sx={{
        position: 'relative',
        textAlign: 'center',
        px: { xs: 3, md: 2 },
        maxWidth: 680,
      }}>
        <Typography sx={{
          fontSize: '0.6rem',
          letterSpacing: '0.4em',
          color: 'rgba(255,255,255,0.28)',
          mb: 2.5,
          fontWeight: 400,
        }}>
          EXPLORACION DEL UNIVERSO OBSERVABLE
        </Typography>

        <Typography sx={{
          fontWeight: 200,
          fontSize: { xs: '2.6rem', md: '4rem' },
          color: '#fff',
          lineHeight: 1.12,
          letterSpacing: '-0.02em',
          mb: 3,
        }}>
          Mas alla de lo<br />que puedes ver.
        </Typography>

        <Typography sx={{
          fontSize: '0.82rem',
          lineHeight: 1.9,
          color: 'rgba(255,255,255,0.38)',
          fontWeight: 300,
          letterSpacing: '0.03em',
        }}>
          El universo tiene 93 mil millones de anos luz de diametro.<br />
          Llevamos siglos mirando. Apenas estamos empezando.
        </Typography>
      </Box>

      <Box sx={{
        position: 'absolute',
        bottom: '2rem',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 1,
      }}>
        <Typography sx={{
          fontSize: '0.55rem',
          letterSpacing: '0.32em',
          color: 'rgba(255,255,255,0.3)',
        }}>
          SCROLL
        </Typography>
        <Box sx={{
          width: '1px',
          height: '44px',
          background: 'rgba(255,255,255,0.1)',
          position: 'relative',
          overflow: 'hidden',
          '&::after': {
            content: '""',
            position: 'absolute',
            top: '-100%',
            left: 0,
            width: '1px',
            height: '100%',
            background: 'rgba(255,255,255,0.65)',
            animation: 'caer 1.8s ease-in-out infinite',
          },
          '@keyframes caer': {
            '0%':   { top: '-100%' },
            '100%': { top: '100%' },
          },
        }} />
      </Box>

    </Box>
  )
}