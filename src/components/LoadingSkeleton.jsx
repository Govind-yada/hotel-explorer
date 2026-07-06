export default function LoadingSkeleton({ count = 6 }) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-sm"
        >
          <div className="h-48 w-full animate-pulse bg-sandstone2" />
          <div className="space-y-3 p-4">
            <div className="h-4 w-3/4 animate-pulse rounded bg-sandstone2" />
            <div className="h-3 w-1/2 animate-pulse rounded bg-sandstone2" />
            <div className="h-3 w-full animate-pulse rounded bg-sandstone2" />
            <div className="h-3 w-5/6 animate-pulse rounded bg-sandstone2" />
          </div>
        </div>
      ))}
    </div>
  )
}
