function Skeleton({ className = "" }: { className?: string }) {
  return <div aria-hidden="true" className={`animate-pulse rounded-xl bg-slate-200/80 motion-reduce:animate-none ${className}`} />;
}

export default function CareerLoading() {
  return (
    <div role="status" aria-label="Loading careers">
      <span className="sr-only">Loading careers…</span>
      <section className="bg-[#f3e8ff] px-4 pb-10 pt-28">
        <div className="mx-auto max-w-3xl space-y-4">
          <Skeleton className="mx-auto h-12 w-3/5 bg-white/70" />
          <Skeleton className="mx-auto h-5 w-full bg-white/70" />
          <Skeleton className="mx-auto h-5 w-4/5 bg-white/70" />
        </div>
      </section>
      <section className="mx-auto max-w-7xl space-y-10 px-4 py-12">
        {[0, 1].map((item) => (
          <div key={item} className="flex flex-col items-center gap-8 md:flex-row">
            <Skeleton className="aspect-[5/4] w-full md:w-5/12" />
            <div className="w-full space-y-4 md:flex-1">
              <Skeleton className="h-8 w-3/5" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-11/12" />
              <Skeleton className="h-4 w-4/5" />
            </div>
          </div>
        ))}
      </section>
      <section className="bg-[#efecf3] px-4 py-12">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 lg:flex-row">
          <Skeleton className="aspect-[4/3] w-full lg:w-7/12" />
          <div className="w-full space-y-4 rounded-2xl bg-white p-8 shadow-sm lg:flex-1">
            {[0, 1, 2, 3].map((item) => <Skeleton key={item} className="h-10 w-full" />)}
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-11 w-full" />
          </div>
        </div>
      </section>
    </div>
  );
}
