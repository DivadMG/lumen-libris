import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

// La edición de perfil vive en /dashboard (sección "Mi perfil" del sidebar)
// Este archivo redirige automáticamente para no romper ningún link
export default function EditProfile() {
  const navigate = useNavigate()
  useEffect(() => { navigate('/dashboard') }, [navigate])
  return null
}