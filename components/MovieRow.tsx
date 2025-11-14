// components/MovieRow.tsx
'use client';

import { useRef } from "react";
import MovieCard from "./MovieCard";
import type { Movie } from "@/types/movie";

type Props = {
  id: string;
  title: string;
  movies: Movie[] | any[];
};

export default function MovieRow({ id, title, movies }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    const container = containerRef.current;
    if (!container) return;
    const offset = direction === "left" ? -400 : 400;
    container.scrollBy({ left: offset, behavior: "smooth" });
  };

  // Filter out invalid items (no id or no title)
  const validMovies = Array.isArray(movies)
    ? movies.filter(m => {
        const candidate = m?.show ? m.show : m;
        return !!candidate && (!!candidate.id || !!candidate.title || !!candidate.name);
      })
    : [];

  if (!validMovies.length) return null;

  return (
    <section id={id} className="space-y-4">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-lg font-semibold">{title}</h2>

        <div className="hidden gap-2 md:flex">
          <button type="button" className="rounded-full border border-white/10 px-3 py-1 text-sm text-gray-200 transition hover:border-white/40" onClick={() => scroll("left")}>◀</button>
          <button type="button" className="rounded-full border border-white/10 px-3 py-1 text-sm text-gray-200 transition hover:border-white/40" onClick={() => scroll("right")}>▶</button>
        </div>
      </div>

      <div ref={containerRef} className="scroll-snap-x flex gap-4 overflow-x-auto pb-2">
        {validMovies.map((movie, index) => {
          const candidate = movie?.show ? movie.show : movie;
          const key = candidate.id ?? candidate.title ?? `movie-${index}`;
          return <MovieCard key={key} movie={movie} />;
        })}
      </div>
    </section>
  );
}
