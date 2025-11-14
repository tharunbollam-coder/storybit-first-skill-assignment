// lib/tvmaze.ts
import type { Movie, MovieListResponse } from "@/types/movie";

const TVMAZE_API_URL = "https://api.tvmaze.com";

// --------------------------------------------
// RAW TV MAZE SHOW TYPE
// --------------------------------------------
interface TVMazeShow {
  id: number;
  name: string;
  summary: string;
  genres: string[];
  premiered: string | null;
  status: string;
  runtime: number | null;
  officialSite: string | null;
  rating: { average: number | null };
  weight: number;
  image: { medium: string; original: string } | null;
  network: {
    country: { name: string; code: string; timezone: string } | null;
  } | null;
}

// --------------------------------------------
// TVMAZE → MOVIE MAPPER
// --------------------------------------------
const mapTVMazeToMovie = (show: TVMazeShow): Movie => {
  return {
    id: show.id,
    title: show.name,
    name: show.name,

    overview: show.summary?.replace(/<[^>]*>/g, "") || "",

    poster_path: show.image?.medium || null,
    backdrop_path: show.image?.original || null,

    release_date: show.premiered || undefined,
    first_air_date: show.premiered || undefined,

    runtime: show.runtime ?? undefined,
    status: show.status,

    genres: show.genres.map((g, i) => ({
      id: i,
      name: g,
    })),
    genre_ids: [],

    // TVmaze rating 0–10 → convert to 0–100 (for TMDB-like compatibility)
    vote_average: show.rating?.average ? show.rating.average * 10 : 0,
    vote_count: show.weight || 0,

    homepage: show.officialSite || undefined,

    spoken_languages: show.network?.country
      ? [
          {
            english_name: show.network.country.name,
            iso_639_1: show.network.country.code.toLowerCase(),
            name: show.network.country.name,
          },
        ]
      : [],
  };
};

// --------------------------------------------
// SEARCH SHOWS
// --------------------------------------------
export const searchShows = async (
  query: string
): Promise<MovieListResponse> => {
  try {
    const res = await fetch(
      `${TVMAZE_API_URL}/search/shows?q=${encodeURIComponent(query)}`
    );
    const data: Array<{ show: TVMazeShow }> = await res.json();

    return {
      page: 1,
      results: data.map(item => mapTVMazeToMovie(item.show)),
      total_pages: 1,
      total_results: data.length,
    };
  } catch (err) {
    console.error("searchShows error:", err);
    return { page: 1, results: [], total_pages: 0, total_results: 0 };
  }
};

// --------------------------------------------
// POPULAR SHOWS
// --------------------------------------------
export const getPopularShows = async (): Promise<MovieListResponse> => {
  try {
    const res = await fetch(`${TVMAZE_API_URL}/shows`);

    if (!res.ok) throw new Error(`TVmaze error: ${res.statusText}`);

    const data: TVMazeShow[] = await res.json();

    // Sort by highest rating
    const popular = data
      .sort((a, b) => (b.rating?.average || 0) - (a.rating?.average || 0))
      .slice(0, 20);

    return {
      page: 1,
      results: popular.map(show => mapTVMazeToMovie(show)),
      total_pages: 1,
      total_results: popular.length,
    };
  } catch (err) {
    console.error("getPopularShows error:", err);
    return { page: 1, results: [], total_pages: 0, total_results: 0 };
  }
};

// --------------------------------------------
// AIRING TODAY / DAILY SCHEDULE
// --------------------------------------------
export const getAiringToday = async (): Promise<MovieListResponse> => {
  try {
    const res = await fetch(`${TVMAZE_API_URL}/schedule`);

    if (!res.ok) throw new Error(`TVmaze error: ${res.statusText}`);

    const data: Array<{ show: TVMazeShow }> = await res.json();

    // Deduplicate shows
    const uniqueShows = Array.from(
      new Map(data.map(i => [i.show.id, i.show])).values()
    );

    return {
      page: 1,
      results: uniqueShows.map(show => mapTVMazeToMovie(show)),
      total_pages: 1,
      total_results: uniqueShows.length,
    };
  } catch (err) {
    console.error("getAiringToday error:", err);
    return { page: 1, results: [], total_pages: 0, total_results: 0 };
  }
};

// --------------------------------------------
// SHOW DETAILS
// --------------------------------------------
export const getShowDetails = async (id: string): Promise<Movie | null> => {
  try {
    const res = await fetch(`${TVMAZE_API_URL}/shows/${id}`);

    if (res.status === 404) return null;
    if (!res.ok) throw new Error(`TVmaze error: ${res.status}`);

    const data: TVMazeShow = await res.json();

    return mapTVMazeToMovie(data);
  } catch (err) {
    console.error("getShowDetails error:", err);
    return null;
  }
};
