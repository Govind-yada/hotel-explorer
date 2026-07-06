const RATING_OPTIONS = [
  { label: 'Any rating', value: 0 },
  { label: '3+ stars', value: 3 },
  { label: '4+ stars', value: 4 },
  { label: '4.5+ stars', value: 4.5 },
]

const SORT_OPTIONS = [
  { label: 'Recommended', value: 'recommended' },
  { label: 'Price: low to high', value: 'price-asc' },
  { label: 'Price: high to low', value: 'price-desc' },
  { label: 'Highest rated', value: 'rating-desc' },
]

export default function SearchFilterBar({
  query,
  setQuery,
  location,
  setLocation,
  locations,
  minRating,
  setMinRating,
  sortBy,
  setSortBy,
  resultCount,
}) {
  return (
    <div className="sticky top-[65px] z-30 -mt-8 sm:-mt-10">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="rounded-2xl border border-ink/10 bg-parchment/95 p-4 shadow-[0_12px_30px_-15px_rgba(27,38,53,0.4)] backdrop-blur sm:p-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <svg
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/40"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16z"
                />
              </svg>
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by hotel name or city..."
                className="w-full rounded-xl border border-ink/15 bg-white/70 py-2.5 pl-10 pr-3 font-body text-sm text-ink placeholder:text-ink/40 outline-none transition focus:border-marigold focus:ring-2 focus:ring-marigold/30"
              />
            </div>

            <select
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="rounded-xl border border-ink/15 bg-white/70 px-3 py-2.5 font-body text-sm text-ink outline-none transition focus:border-marigold focus:ring-2 focus:ring-marigold/30"
            >
              {locations.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>

            <select
              value={minRating}
              onChange={(e) => setMinRating(Number(e.target.value))}
              className="rounded-xl border border-ink/15 bg-white/70 px-3 py-2.5 font-body text-sm text-ink outline-none transition focus:border-marigold focus:ring-2 focus:ring-marigold/30"
            >
              {RATING_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="rounded-xl border border-ink/15 bg-white/70 px-3 py-2.5 font-body text-sm text-ink outline-none transition focus:border-marigold focus:ring-2 focus:ring-marigold/30"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <p className="mt-3 font-mono text-xs uppercase tracking-wider text-ink/50">
            {resultCount} {resultCount === 1 ? 'stay' : 'stays'} found
          </p>
        </div>
      </div>
    </div>
  )
}
