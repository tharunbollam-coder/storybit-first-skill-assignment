import { Suspense } from 'react';
import MovieRow from '@/components/MovieRow';
import { searchShows } from '@/lib/tvmaze';

interface SearchPageProps {
  searchParams: {
    q?: string;
    page?: string;
  };
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const query = searchParams.q || '';
  const page = Number(searchParams.page) || 1;

  const searchResults = query ? await searchShows(query) : null;

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="container mx-auto px-4">
        <h1 className="mb-8 text-3xl font-bold text-white">
          {query ? `Search Results for "${query}"` : 'Search TV Shows'}
        </h1>

        <Suspense fallback={<div className="text-white">Loading...</div>}>
          {searchResults ? (
            searchResults.results.length > 0 ? (
              <div className="space-y-8">
                <MovieRow
                  id="search-results"
                  title={`Found ${searchResults.total_results} results`}
                  movies={searchResults.results}
                />
                
                {/* Pagination */}
                {searchResults.total_pages > 1 && (
                  <div className="mt-8 flex justify-center gap-4">
                    {page > 1 && (
                      <a
                        href={`/search?q=${encodeURIComponent(query)}&page=${page - 1}`}
                        className="rounded-md bg-white/10 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/20"
                      >
                        Previous
                      </a>
                    )}
                    {page < searchResults.total_pages && (
                      <a
                        href={`/search?q=${encodeURIComponent(query)}&page=${page + 1}`}
                        className="rounded-md bg-brand px-4 py-2 text-sm font-medium text-white transition hover:bg-brand/90"
                      >
                        Next
                      </a>
                    )}
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center text-gray-400">
                <p className="text-lg">No results found for "{query}"</p>
                <p className="mt-2">Try a different search term</p>
              </div>
            )
          ) : (
            <div className="text-center text-gray-400">
              <p className="text-lg">Enter a search term to find TV shows</p>
            </div>
          )}
        </Suspense>
      </div>
    </div>
  );
}
