export function EmptyState({ onReset }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-ink/20 bg-white/50 py-20 text-center">
      <span className="font-display text-3xl">🧳</span>
      <h3 className="font-display text-xl font-semibold text-ink">
        No stays match that search
      </h3>
      <p className="max-w-sm font-body text-sm text-ink/60">
        Try a different city, loosen the rating filter, or clear your search
        to see everything again.
      </p>
      <button
        onClick={onReset}
        className="mt-2 rounded-full bg-ink px-5 py-2 font-body text-sm font-medium text-parchment transition hover:bg-ink/85"
      >
        Reset filters
      </button>
    </div>
  )
}

export function ErrorState({ message, onRetry }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-2xl border border-coral/30 bg-coral/5 py-20 text-center">
      <span className="font-display text-3xl">⚠️</span>
      <h3 className="font-display text-xl font-semibold text-ink">
        Couldn't load hotels
      </h3>
      <p className="max-w-sm font-body text-sm text-ink/60">{message}</p>
      <button
        onClick={onRetry}
        className="mt-2 rounded-full bg-coral px-5 py-2 font-body text-sm font-medium text-white transition hover:opacity-90"
      >
        Try again
      </button>
    </div>
  )
}
