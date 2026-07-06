import HotelCard from './HotelCard'

export default function HotelGrid({ hotels, onOpen, favorites, onToggleFavorite }) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {hotels.map((hotel) => (
        <HotelCard
          key={hotel.id}
          hotel={hotel}
          onOpen={onOpen}
          isFavorite={favorites.has(hotel.id)}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  )
}
