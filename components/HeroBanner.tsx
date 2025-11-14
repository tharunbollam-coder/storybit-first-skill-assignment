import Image from "next/image";
import Link from "next/link";

import type { Movie } from "@/types/movie";
import { buildImageUrl } from "@/lib/images";

type Props = {
  movie: Movie;
};

export default function HeroBanner({ movie }: Props) {
  const backdrop = movie.backdrop_path ?? movie.poster_path;

  return (
    <section className="relative min-h-[420px] overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 to-white/0 shadow-glow">
      {backdrop ? (
        <Image
          src={buildImageUrl(backdrop, "original")}
          alt={movie.title ?? movie.name ?? "Featured title"}
          fill
          priority
          className="object-cover opacity-60"
          sizes="(max-width: 768px) 100vw, 100vw"
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-brand-muted to-black" />
      )}

      <div className="absolute inset-0 bg-hero-fade" />

      <div className="relative z-10 flex h-full flex-col justify-end gap-4 p-8 md:p-12">
        <p className="text-sm uppercase tracking-[0.25rem] text-red-200/80">
          Spotlight
        </p>
        <h1 className="text-3xl font-semibold leading-tight sm:text-4xl md:text-5xl">
          {movie.title ?? movie.name}
        </h1>
        <p className="max-w-2xl text-sm text-gray-200 md:text-base">
          {movie.overview || "No synopsis available for this title."}
        </p>

        <div className="flex flex-wrap gap-3 pt-4">
          <Link
            href={`/movie/${movie.id}`}
            className="rounded-full bg-brand px-6 py-2 text-sm font-semibold text-white transition hover:bg-brand/80"
          >
            Watch details
          </Link>
          {movie.release_date && (
            <span className="rounded-full border border-white/20 px-4 py-2 text-sm text-gray-200">
              {new Date(movie.release_date).getFullYear()}
            </span>
          )}
          {movie.vote_average ? (
            <span className="rounded-full border border-white/20 px-4 py-2 text-sm text-gray-200">
              ⭐ {(movie.vote_average ?? 0).toFixed(1)} / 10
            </span>
          ) : null}
        </div>
      </div>
    </section>
  );
}
