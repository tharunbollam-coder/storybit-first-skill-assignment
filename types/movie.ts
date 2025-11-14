export interface Genre {
  id: number;
  name: string;
}

export interface SpokenLanguage {
  english_name: string;
  iso_639_1: string;
  name: string;
}

export interface Movie {
  // Common fields
  id: string | number;
  
  // Title/Name (TVmaze uses 'name' for shows)
  title?: string;
  name?: string;
  
  // Description/Summary
  overview?: string;
  summary?: string;
  
  // Images
  poster_path?: string | null;
  backdrop_path?: string | null;
  image?: {
    medium?: string;
    original?: string;
  } | null;
  
  // Dates
  release_date?: string; // For movies
  first_air_date?: string; // For TV shows
  premiered?: string; // TVmaze specific
  
  // Details
  runtime?: number | null;
  status?: string;
  
  // Genres
  genres?: (string | Genre)[];
  genre_ids?: number[];
  
  // Language
  spoken_languages?: SpokenLanguage[];
  language?: string;
  
  // Ratings
  vote_average?: number;
  vote_count?: number;
  rating?: {
    average?: number;
  };
  
  // External links
  homepage?: string | null;
  officialSite?: string | null;
  
  // TVMaze specific
  _embedded?: any;
  externals?: {
    imdb?: string;
    thetvdb?: number;
    tvrage?: number;
  };
  
  // For search results
  show?: any;
}

export interface MovieListResponse {
  page: number;
  results: Movie[];
  total_pages: number;
  total_results: number;
}

