// components/MovieCard.tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import type { Movie } from "@/types/movie";

export default function MovieCard({ movie }: { movie: Movie | any }) {
  // Support both formats: TVMaze search result { show: { ... } } OR direct mapped Movie
  const show = movie?.show ? movie.show : movie;

  const id = show?.id;
  if (!id) {
    // Silent fail to avoid creating /movie/undefined links
    console.error("MovieCard missing id — skipping render:", movie);
    return null;
  }

  const poster = show.poster_path || show.backdrop_path || show.image || show.image?.medium || show.image?.original || "/placeholder.png";
  const title = show.title || show.name || show.name || "Untitled";

  const releaseDate = show.release_date || show.first_air_date || show.premiered || null;

  const ratingNum = typeof show.vote_average === "number" ? show.vote_average : typeof show.rating?.average === "number" ? show.rating.average * 10 : null; // keep consistent with mapping

  return (
    <Link href={`/movie/${id}`} className="scroll-snap-child group min-w-[150px] max-w-[200px] rounded-2xl border border-white/5 bg-white/5 transition hover:-translate-y-1 hover:border-white/20 hover:bg-white/10">
      <div className="relative h-56 overflow-hidden rounded-2xl">
        <Image src={poster} alt={title} fill className="object-cover transition duration-500 group-hover:scale-105" />
      </div>

      <div className="space-y-1 p-3">
        <p className="line-clamp-2 text-sm font-medium text-white">{title}</p>

        <div className="flex items-center justify-between text-xs text-gray-400">
          <span>
            {releaseDate
              ? new Date(releaseDate).toLocaleDateString(undefined, { year: "numeric" })
              : "TBA"}
          </span>

          {ratingNum ? <span className="text-yellow-400">⭐ {(ratingNum / 10).toFixed(1)}</span> : null}
        </div>
      </div>
    </Link>
  );
}
