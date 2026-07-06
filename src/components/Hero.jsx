export default function Hero({ totalCount }) {
  return (
    <section className="relative overflow-hidden bg-ink text-parchment">
      <div className="pointer-events-none absolute inset-0 bg-grain" />
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-20 blur-3xl"
        style={{ background: 'radial-gradient(circle, #DDA13A, transparent 70%)' }}
      />
      <div
        className="pointer-events-none absolute -left-16 bottom-0 h-56 w-56 rounded-full opacity-20 blur-3xl"
        style={{ background: 'radial-gradient(circle, #2E6B6B, transparent 70%)' }}
      />
      <div className="relative mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-marigold">
          Est. for the curious traveler
        </p>
        <h1 className="mt-4 max-w-2xl font-display text-4xl font-semibold leading-tight text-balance sm:text-5xl md:text-6xl">
          Every stay tells a postcard's worth of story.
        </h1>
        <p className="mt-5 max-w-xl font-body text-base text-parchment/75 sm:text-lg">
          Browse {totalCount > 0 ? totalCount : ''} hotels across India — from
          rooftop pools in Jaipur to quiet spa retreats in Ahmedabad. Search,
          filter, and find the one worth stamping in your passport.
        </p>
      </div>
    </section>
  )
}
