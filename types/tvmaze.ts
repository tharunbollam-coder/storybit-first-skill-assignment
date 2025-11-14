export interface TVMazeShow {
  id: number;
  url: string;
  name: string;
  type: string;
  language: string;
  genres: string[];
  status: string;
  runtime: number | null;
  premiered: string | null;
  ended: string | null;
  officialSite: string | null;
  schedule: {
    time: string;
    days: string[];
  };
  rating: {
    average: number | null;
  };
  weight: number;
  network: {
    id: number;
    name: string;
    country: {
      name: string;
      code: string;
      timezone: string;
    } | null;
  } | null;
  webChannel: {
    id: number;
    name: string;
    country: string | null;
  } | null;
  dvdCountry: string | null;
  externals: {
    tvrage: number | null;
    thetvdb: number | null;
    imdb: string | null;
  };
  image: {
    medium: string;
    original: string;
  } | null;
  summary: string;
  updated: number;
  _links: {
    self: {
      href: string;
    };
    previousepisode?: {
      href: string;
    };
  };
}

export interface TVMazeShowSearchResult {
  score: number;
  show: TVMazeShow;
}

// This is the unified interface that our app will use
export interface Show {
  id: number;
  name: string;
  summary: string;
  image: string | null;
  poster_path: string | null;
  backdrop_path: string | null;
  genres: string[];
  status: string;
  runtime: number | null;
  premiered: string | null;
  rating: number | null;
  language: string;
  type: string;
  officialSite: string | null;
  schedule: {
    time: string;
    days: string[];
  };
  network: string | null;
  externals: {
    imdb: string | null;
  };
}
