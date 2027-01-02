export default function Loading() {
  return (
    <main
      aria-busy="true"
      aria-label="Loading page content"
      className="pt-28 md:pt-32 pb-20 bg-slate-50 min-h-screen"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
        {/* Hero / Header skeleton */}
        <div className="flex flex-col items-center text-center space-y-4">
          <div className="skeleton-shimmer h-7 w-44 rounded-full" />
          <div className="skeleton-shimmer h-12 sm:h-16 w-full max-w-xl rounded-2xl" />
          <div className="skeleton-shimmer h-5 w-full max-w-md rounded-xl" />
        </div>

        {/* Featured media skeleton */}
        <div className="rounded-[2rem] sm:rounded-[2.5rem] bg-white border border-slate-200/70 p-5 sm:p-8 shadow-premium grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 skeleton-shimmer aspect-video rounded-[1.5rem]" />
          <div className="lg:col-span-5 space-y-4">
            <div className="skeleton-shimmer h-6 w-36 rounded-full" />
            <div className="skeleton-shimmer h-9 w-full rounded-xl" />
            <div className="skeleton-shimmer h-4 w-5/6 rounded-lg" />
            <div className="skeleton-shimmer h-4 w-2/3 rounded-lg" />
            <div className="flex gap-3 pt-2">
              <div className="skeleton-shimmer h-12 flex-1 rounded-2xl" />
              <div className="skeleton-shimmer h-12 w-32 rounded-2xl" />
            </div>
          </div>
        </div>

        {/* Card grid skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[0, 1, 2].map((item) => (
            <div
              key={item}
              className="rounded-[2rem] bg-white border border-slate-200/70 overflow-hidden shadow-premium"
            >
              <div className="skeleton-shimmer aspect-video w-full" />
              <div className="p-6 space-y-3">
                <div className="skeleton-shimmer h-4 w-24 rounded-full" />
                <div className="skeleton-shimmer h-6 w-4/5 rounded-xl" />
                <div className="skeleton-shimmer h-4 w-full rounded-lg" />
                <div className="skeleton-shimmer h-11 w-full rounded-xl mt-2" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
