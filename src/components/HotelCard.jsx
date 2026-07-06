export default function HotelCard({ hotel, onOpen, isFavorite, onToggleFavorite }) {
  return (
    <article
      className="perforated-edge animate-fade-up group flex cursor-pointer flex-col overflow-hidden rounded-b-2xl rounded-t-lg border border-ink/10 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
      onClick={() => onOpen(hotel)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') onOpen(hotel)
      }}
    >
      <div className="relative h-48 w-full overflow-hidden bg-sandstone2">
        <img
          src={hotel.thumbnail}
          alt={hotel.name}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <button
          onClick={(e) => {
            e.stopPropagation()
            onToggleFavorite(hotel.id)
          }}
          aria-label={isFavorite ? 'Remove from saved stays' : 'Save this stay'}
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-ink/40 text-parchment backdrop-blur transition hover:bg-ink/60"
        >
          <svg
            className="h-4.5 w-4.5"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill={isFavorite ? '#DDA13A' : 'none'}
            stroke={isFavorite ? '#DDA13A' : 'currentColor'}
            strokeWidth="2"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 21c-4.5-3-9-6.5-9-11a5.5 5.5 0 0110-3.2A5.5 5.5 0 0121 10c0 4.5-4.5 8-9 11z"
            />
          </svg>
        </button>

        <div className="rating-stamp absolute bottom-3 left-3 flex h-11 w-11 items-center justify-center rounded-full border-2 border-parchment bg-teal font-mono text-sm font-semibold text-parchment shadow">
          {hotel.rating.toFixed(1)}
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-lg font-semibold leading-snug text-ink">
            {hotel.name}
          </h3>
        </div>
        <p className="flex items-center gap-1 font-body text-sm text-ink/60">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 21s-7-6.5-7-11.5A7 7 0 0112 2a7 7 0 017 7.5C19 14.5 12 21 12 21z" />
            <circle cx="12" cy="9.5" r="2.2" />
          </svg>
          {hotel.location}
        </p>
        <p className="line-clamp-2 font-body text-sm text-ink/55">
          {hotel.description}
        </p>

        <div className="mt-auto flex items-center justify-between pt-3">
          <div className="font-mono text-ink">
            <span className="text-lg font-semibold">
              ₹{hotel.price.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
            </span>
            <span className="text-xs text-ink/50"> / night</span>
          </div>
          <span className="rounded-full border border-marigold/40 bg-marigold/10 px-3 py-1 font-mono text-xs uppercase tracking-wide text-marigoldDark">
            View
          </span>
        </div>
      </div>
    </article>
  )
}
