export default function LoadingMovie() {
  return (
    <div className="space-y-6">
      <div className="h-[420px] animate-pulse rounded-3xl bg-white/5" />
      <div className="grid gap-6 lg:grid-cols-[2fr,1fr]">
        <div className="h-48 animate-pulse rounded-3xl bg-white/5" />
        <div className="h-48 animate-pulse rounded-3xl bg-white/5" />
      </div>
    </div>
  );
}

