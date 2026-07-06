export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-parchment/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <div className="flex items-center gap-2">
          <span className="font-display text-2xl font-semibold tracking-tight text-ink">
            Wanderstay
          </span>
          <span className="hidden rounded-full bg-marigold/20 px-2 py-0.5 text-[11px] font-mono uppercase tracking-wider text-marigoldDark sm:inline">
            India
          </span>
        </div>
        <nav className="font-body text-sm text-ink/70">
          <span>500 stays, one search away</span>
        </nav>
      </div>
    </header>
  )
}
