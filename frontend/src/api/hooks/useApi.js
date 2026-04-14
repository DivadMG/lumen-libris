import { useState } from 'react'
import axios from 'axios'

// Hook genérico para consumir la Rick & Morty API
export function useRickAndMorty() {
  const [data, setData]     = useState([])
  const [info, setInfo]     = useState({})
  const [loading, setLoading] = useState(false)
  const [error, setError]   = useState(null)

  const fetch = async (page = 1, query = '') => {
    setLoading(true)
    setError(null)
    try {
      const params = { page }
      if (query) params.name = query
      const res = await axios.get('https://rickandmortyapi.com/api/character', { params })
      setData(res.data.results || [])
      setInfo(res.data.info   || {})
    } catch (err) {
      if (err.response?.status === 404) { setData([]); setInfo({}) }
      else setError('No se pudo cargar los personajes.')
    } finally {
      setLoading(false)
    }
  }

  return { data, info, loading, error, fetch }
}