function Skeleton({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`animate-pulse rounded-lg bg-slate-200/80 motion-reduce:animate-none ${className}`}
    />
  );
}

export default function BlogLoading() {
  return (
    <div role="status" aria-label="Loading blogs">
      <span className="sr-only">Loading blogs…</span>
      <section className="bg-[#f3e8ff] pb-12 pt-24 md:py-20">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex flex-col items-center gap-8 lg:flex-row lg:gap-12">
            <div className="w-full space-y-4 lg:w-1/2">
              <Skeleton className="mx-auto h-10 w-4/5 lg:mx-0 lg:h-14" />
              <Skeleton className="mx-auto h-5 w-3/4 lg:mx-0" />
              <Skeleton className="h-[68px] w-full max-w-md rounded-full bg-white/80" />
            </div>
            <Skeleton className="aspect-[5/3] w-full max-w-md rounded-2xl bg-white/50 lg:w-1/2 lg:max-w-full" />
          </div>
        </div>
      </section>
      <section className="bg-[#fbfcfe] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-8 flex gap-2 overflow-hidden py-2">
            {Array.from({ length: 6 }, (_, i) => (
              <Skeleton key={i} className="h-9 w-24 shrink-0 rounded-full" />
            ))}
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 6 }, (_, i) => (
              <div key={i} aria-hidden="true" className="overflow-hidden rounded-[22px] border border-slate-100 bg-white shadow-sm">
                <Skeleton className="h-[220px] w-full rounded-none" />
                <div className="space-y-3 p-4">
                  <Skeleton className="h-5 w-11/12" />
                  <Skeleton className="h-5 w-3/4" />
                  <Skeleton className="h-3 w-full" />
                  <Skeleton className="h-3 w-4/5" />
                  <Skeleton className="mt-4 h-4 w-24" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
