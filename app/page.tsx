import HeroBanner from "@/components/HeroBanner";
import MovieRow from "@/components/MovieRow";
import { getPopularShows, getAiringToday } from "@/lib/tvmaze";

export default async function HomePage() {
  // Fetch both lists in parallel
  const [popular, airingToday] = await Promise.all([
    getPopularShows(),
    getAiringToday(),
  ]);

  const heroMovie = popular?.results?.[0] || null;
  const popularResults = popular?.results ?? [];
  const topRated = [...popularResults]
    .sort((a, b) => (b.vote_average ?? 0) - (a.vote_average ?? 0))
    .slice(0, 12);

  return (
    <main className="space-y-12">
      {/* Hero Banner */}
      {heroMovie && <HeroBanner movie={heroMovie} />}

      {/* Rows */}
      <div className="space-y-12 mt-8">
        {/* Popular */}
        <MovieRow
          id="popular"
          title="Popular Shows"
          movies={popular?.results?.slice(0, 12) || []}
        />

        {/* Airing Today */}
        <MovieRow
          id="airing-today"
          title="Airing Today"
          movies={airingToday?.results?.slice(0, 12) || []}
        />

        {/* Top Rated */}
        <MovieRow
          id="top-rated"
          title="Top Rated Picks"
          movies={topRated}
        />
      </div>
    </main>
  );
}
