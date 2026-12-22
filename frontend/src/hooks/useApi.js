import { useEffect, useState } from 'react'

import { apiGet } from '../api'
import fallbackData from '../data/apiFallback.json'

export function useApi(path, initial = []) {
  const fallback = fallbackData[path] ?? initial
  const [data, setData] = useState(fallback)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let alive = true
    setLoading(true)
    setError(null)
    apiGet(path)
      .then((result) => {
        if (!alive) return
        // Empty API responses keep the bundled fallback so sections never go blank.
        const isEmpty = Array.isArray(result) && result.length === 0
        if (!isEmpty) setData(result)
      })
      .catch((err) => {
        if (alive) setError(err)
      })
      .finally(() => {
        if (alive) setLoading(false)
      })
    return () => {
      alive = false
    }
  }, [path])

  return { data, loading, error }
}
