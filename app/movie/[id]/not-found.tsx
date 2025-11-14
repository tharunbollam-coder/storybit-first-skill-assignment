import Link from "next/link";

export default function MovieNotFound() {
  return (
    <div className="rounded-3xl border border-white/5 bg-white/5 p-10 text-center">
      <h1 className="text-2xl font-semibold">We couldn’t find that title</h1>
      <p className="mt-4 text-gray-300">
        The movie you’re looking for may have been removed or is unavailable in
        this feed.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex rounded-full bg-brand px-6 py-2 text-sm font-semibold text-white transition hover:bg-brand/80"
      >
        Return home
      </Link>
    </div>
  );
}

