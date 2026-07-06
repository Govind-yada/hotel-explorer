import { useEffect, useState } from 'react'

export default function HotelModal({ hotel, onClose, isFavorite, onToggleFavorite }) {
  const [activePhoto, setActivePhoto] = useState(0)

  useEffect(() => {
    setActivePhoto(0)
  }, [hotel])

  useEffect(() => {
    if (!hotel) return undefined

    function handleKey(e) {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [hotel, onClose])

  if (!hotel) return null

  const photos = hotel.photos.length ? hotel.photos : [hotel.thumbnail]

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/70 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={hotel.name}
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-parchment shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-ink/50 text-parchment backdrop-blur transition hover:bg-ink/70"
        >
          ✕
        </button>

        <div className="relative h-72 w-full shrink-0 bg-sandstone2 sm:h-80">
          <img
            src={photos[activePhoto]}
            alt={`${hotel.name} photo ${activePhoto + 1}`}
            className="h-full w-full object-cover"
          />
          {photos.length > 1 && (
            <>
              <button
                onClick={() =>
                  setActivePhoto((i) => (i === 0 ? photos.length - 1 : i - 1))
                }
                aria-label="Previous photo"
                className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-ink/40 text-parchment backdrop-blur transition hover:bg-ink/60"
              >
                ‹
              </button>
              <button
                onClick={() => setActivePhoto((i) => (i + 1) % photos.length)}
                aria-label="Next photo"
                className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-ink/40 text-parchment backdrop-blur transition hover:bg-ink/60"
              >
                ›
              </button>
              <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
                {photos.slice(0, 8).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActivePhoto(i)}
                    aria-label={`Go to photo ${i + 1}`}
                    className={`h-1.5 w-1.5 rounded-full transition ${
                      i === activePhoto ? 'w-4 bg-marigold' : 'bg-parchment/60'
                    }`}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        <div className="overflow-y-auto p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-semibold text-ink">
                {hotel.name}
              </h2>
              <p className="mt-1 flex items-center gap-1 font-body text-sm text-ink/60">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 21s-7-6.5-7-11.5A7 7 0 0112 2a7 7 0 017 7.5C19 14.5 12 21 12 21z" />
                  <circle cx="12" cy="9.5" r="2.2" />
                </svg>
                {hotel.location}
              </p>
            </div>
            <div className="flex items-center gap-1 rounded-full bg-teal px-3 py-1.5 font-mono text-sm font-semibold text-parchment">
              ★ {hotel.rating.toFixed(1)}
            </div>
          </div>

          <p className="mt-4 font-body text-sm leading-relaxed text-ink/70">
            {hotel.description}
          </p>

          <div className="mt-6 flex items-center justify-between border-t border-ink/10 pt-5">
            <div className="font-mono text-ink">
              <span className="text-2xl font-semibold">
                ₹{hotel.price.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
              </span>
              <span className="text-sm text-ink/50"> / night</span>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => onToggleFavorite(hotel.id)}
                className="rounded-full border border-ink/20 px-4 py-2 font-body text-sm font-medium text-ink transition hover:bg-ink/5"
              >
                {isFavorite ? '♥ Saved' : '♡ Save'}
              </button>
              <button className="rounded-full bg-marigold px-5 py-2 font-body text-sm font-semibold text-ink transition hover:bg-marigoldDark hover:text-parchment">
                Book this stay
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
