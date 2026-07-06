import { useEffect, useMemo, useState } from 'react'
import { fetchHotels } from '../api/hotelApi'

const PAGE_SIZE = 12

export function useHotels() {
  const [hotels, setHotels] = useState([])
  const [status, setStatus] = useState('loading') // loading | success | error
  const [error, setError] = useState(null)

  const [query, setQuery] = useState('')
  const [location, setLocation] = useState('All cities')
  const [minRating, setMinRating] = useState(0)
  const [sortBy, setSortBy] = useState('recommended')
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)

  useEffect(() => {
    let cancelled = false

    setStatus('loading')
    fetchHotels()
      .then((data) => {
        if (cancelled) return
        setHotels(data)
        setStatus('success')
      })
      .catch((err) => {
        if (cancelled) return
        setError(err.message || 'Something went wrong')
        setStatus('error')
      })

    return () => {
      cancelled = true
    }
  }, [])

  const locations = useMemo(() => {
    const unique = Array.from(new Set(hotels.map((h) => h.location))).sort()
    return ['All cities', ...unique]
  }, [hotels])

  const filtered = useMemo(() => {
    let result = hotels

    if (query.trim()) {
      const q = query.trim().toLowerCase()
      result = result.filter(
        (h) =>
          h.name.toLowerCase().includes(q) ||
          h.location.toLowerCase().includes(q)
      )
    }

    if (location !== 'All cities') {
      result = result.filter((h) => h.location === location)
    }

    if (minRating > 0) {
      result = result.filter((h) => h.rating >= minRating)
    }

    const sorted = [...result]
    switch (sortBy) {
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price)
        break
      case 'rating-desc':
        sorted.sort((a, b) => b.rating - a.rating)
        break
      default:
        // 'recommended' — keep a stable blend of rating then price
        sorted.sort((a, b) => b.rating - a.rating || a.price - b.price)
    }

    return sorted
  }, [hotels, query, location, minRating, sortBy])

  // Reset pagination whenever the filters change
  useEffect(() => {
    setVisibleCount(PAGE_SIZE)
  }, [query, location, minRating, sortBy])

  const visible = filtered.slice(0, visibleCount)
  const hasMore = visibleCount < filtered.length

  return {
    status,
    error,
    locations,
    query,
    setQuery,
    location,
    setLocation,
    minRating,
    setMinRating,
    sortBy,
    setSortBy,
    results: visible,
    resultCount: filtered.length,
    totalCount: hotels.length,
    hasMore,
    loadMore: () => setVisibleCount((c) => c + PAGE_SIZE),
  }
}
