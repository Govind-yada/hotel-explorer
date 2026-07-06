import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import SearchFilterBar from './components/SearchFilterBar'
import HotelGrid from './components/HotelGrid'
import HotelModal from './components/HotelModal'
import LoadingSkeleton from './components/LoadingSkeleton'
import { EmptyState, ErrorState } from './components/EmptyState'
import { useHotels } from './hooks/useHotels'
import { useFavorites } from './hooks/useFavorites'

export default function App() {
  const {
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
    results,
    resultCount,
    totalCount,
    hasMore,
    loadMore,
  } = useHotels()

  const { favorites, toggleFavorite } = useFavorites()
  const [selectedHotel, setSelectedHotel] = useState(null)

  function resetFilters() {
    setQuery('')
    setLocation('All cities')
    setMinRating(0)
    setSortBy('recommended')
  }

  return (
    <div className="min-h-screen bg-sandstone font-body">
      <Navbar />
      <Hero totalCount={totalCount} />

      <SearchFilterBar
        query={query}
        setQuery={setQuery}
        location={location}
        setLocation={setLocation}
        locations={locations}
        minRating={minRating}
        setMinRating={setMinRating}
        sortBy={sortBy}
        setSortBy={setSortBy}
        resultCount={resultCount}
      />

      <main className="mx-auto max-w-6xl px-5 pb-24 pt-10 sm:px-8">
        {status === 'loading' && <LoadingSkeleton count={9} />}

        {status === 'error' && (
          <ErrorState message={error} onRetry={() => window.location.reload()} />
        )}

        {status === 'success' && resultCount === 0 && (
          <EmptyState onReset={resetFilters} />
        )}

        {status === 'success' && resultCount > 0 && (
          <>
            <HotelGrid
              hotels={results}
              onOpen={setSelectedHotel}
              favorites={favorites}
              onToggleFavorite={toggleFavorite}
            />

            {hasMore && (
              <div className="mt-10 flex justify-center">
                <button
                  onClick={loadMore}
                  className="rounded-full border border-ink/20 bg-white px-6 py-2.5 font-body text-sm font-medium text-ink shadow-sm transition hover:border-marigold hover:text-marigoldDark"
                >
                  Show more stays
                </button>
              </div>
            )}
          </>
        )}
      </main>

      <footer className="border-t border-ink/10 bg-parchment py-8">
        <div className="mx-auto max-w-6xl px-5 text-center font-mono text-xs uppercase tracking-wider text-ink/40 sm:px-8">
          Wanderstay — data via Demo Hotels API
        </div>
      </footer>

      <HotelModal
        hotel={selectedHotel}
        onClose={() => setSelectedHotel(null)}
        isFavorite={selectedHotel ? favorites.has(selectedHotel.id) : false}
        onToggleFavorite={toggleFavorite}
      />
    </div>
  )
}
