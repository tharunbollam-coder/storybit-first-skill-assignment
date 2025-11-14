// app/movie/[id]/page.tsx
import Image from "next/image";
import { notFound } from "next/navigation";
import { getShowDetails } from "@/lib/tvmaze";
import type { Movie } from "@/types/movie";

type PageParams = { id: string };

/**
 * If params is a Promise-like (ReactPromise/Turbopack), await it.
 * This guards against the case where params arrives wrapped and fixes
 * the "ReactPromise" debug output / invalid source map issues.
 */
async function resolveParams(params: any): Promise<PageParams> {
  // If it's a Promise-like (thenable), await it
  if (params && typeof params.then === "function") {
    try {
      const resolved = await params;
      // If resolved contains .value (ReactPromise), try that too
      if (resolved && resolved.value && typeof resolved.value === "object") {
        return resolved.value as PageParams;
      }
      return resolved as PageParams;
    } catch {
      // fallthrough to using original params (will be validated later)
    }
  }

  // If it has a .value property (some debugging wrappers), prefer that
  if (params && params.value && typeof params.value === "object") {
    return params.value as PageParams;
  }

  return params as PageParams;
}

const createHTML = (html?: string | null) => ({ __html: html || "No summary available." });

const formatDate = (dateString?: string) => {
  if (!dateString) return "N/A";
  try {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  } catch {
    return dateString;
  }
};

const formatRuntime = (runtime?: number | null) => {
  if (!runtime) return "N/A";
  const hours = Math.floor(runtime / 60);
  const minutes = runtime % 60;
  return `${hours ? `${hours}h ` : ""}${minutes ? `${minutes}m` : ""}`.trim();
};

export default async function MovieDetailPage({ params }: { params: any }) {
  const resolvedParams = await params;
  console.log("DEBUG — route params:", resolvedParams);

  const { id } = resolvedParams ?? {};

  // Validate ID
  if (!id || isNaN(Number(id))) {
    // invalid id — show 404
    notFound();
  }

  // Fetch show details (your helper returns a mapped Movie type)
  let movie: Movie | null = null;
  try {
    movie = await getShowDetails(String(id));
  } catch (err) {
    console.error("[page] getShowDetails error:", err, { id });
    notFound();
  }

  if (!movie || !movie.id) {
    notFound();
  }

  // Fields from your mapped Movie type
  const title = movie.title || movie.name || "Untitled";
  const summary = movie.overview || "No summary available.";
  const image =
    movie.backdrop_path ||
    movie.poster_path ||
    movie.poster_path ||
    "/placeholder.png";

  const genres = Array.isArray(movie.genres) ? movie.genres.map(g => (typeof g === "string" ? g : (g as any).name)).filter(Boolean) : [];
  const premiered = formatDate(movie.release_date || movie.first_air_date);
  const rating = typeof movie.vote_average === "number" ? (movie.vote_average / 10).toFixed(1) : "N/A"; // your mapping set vote_average *10 earlier
  const status = (movie as any).status || "Unknown";
  const network = (movie as any).homepage || "N/A"; // fallback

  const schedule = (movie as any).schedule ? `${(movie as any).schedule} ` : "No schedule available";

  return (
    <article className="space-y-10">
      {/* Hero */}
      <div className="relative min-h-[420px] overflow-hidden rounded-3xl border border-white/5 bg-white/5">
        <Image src={image} alt={title} fill className="object-cover opacity-70" priority />

        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60" />

        <div className="relative z-10 flex h-full flex-col justify-end gap-4 p-6 md:p-12">
          <div className="flex flex-wrap items-center gap-2">
            {genres.map((genre, i) => (
              <span key={i} className="rounded-full bg-red-600/80 px-3 py-1 text-xs font-medium text-white">
                {genre}
              </span>
            ))}
          </div>

          <h1 className="text-4xl font-bold text-white sm:text-5xl md:text-6xl">{title}</h1>

          <div className="text-lg leading-relaxed text-white/80">
            <div dangerouslySetInnerHTML={createHTML(summary)} />
          </div>

          <div className="flex flex-wrap items-center gap-3 text-sm text-gray-200">
            <span className="flex items-center gap-1 rounded-full bg-white/10 px-3 py-1">⭐ {rating}/10</span>

            <span className="rounded-full border border-white/10 px-3 py-1">{premiered}</span>

            <span className="rounded-full border border-white/10 px-3 py-1">{formatRuntime(movie.runtime)}</span>

            <span className="rounded-full border border-white/10 px-3 py-1 capitalize">{String(status).toLowerCase()}</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="grid gap-8 lg:grid-cols-[2fr,1fr]">
        <section className="space-y-6 rounded-3xl border border-white/5 bg-white/5 p-6">
          <h2 className="text-2xl font-semibold text-white">About the Show</h2>
          <div className="leading-relaxed text-gray-200" dangerouslySetInnerHTML={createHTML(summary)} />
          {(movie.homepage || (movie as any).officialSite) && (
            <div className="pt-4">
              <a href={movie.homepage || (movie as any).officialSite} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">
                Visit Official Website
              </a>
            </div>
          )}
        </section>

        <section className="rounded-3xl border border-white/5 bg-white/5 p-6 space-y-4">
          <h2 className="text-lg font-semibold text-white">Show Details</h2>
          <dl className="space-y-3 text-sm text-gray-300">
            <Detail label="Status" value={String(status)} />
            <Detail label="Network" value={String(network)} />
            <Detail label="Schedule" value={String(schedule)} />
            <Detail label="Type" value={String((movie as any).type || "N/A")} />
            <Detail label="Runtime" value={formatRuntime(movie.runtime)} />
          </dl>
        </section>
      </div>
    </article>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4">
      <dt className="text-gray-400">{label}</dt>
      <dd className="text-right font-medium text-white">{value}</dd>
    </div>
  );
}
