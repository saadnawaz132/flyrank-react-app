import { Sparkles, Star, Clock, Film, ArrowLeft } from "lucide-react";

export default function MovieMatchResults({
  movies,
  query,
  onMovieSelect,
  onBack,
}) {
  if (!query) {
    return null;
  }

  return (
    <section
      aria-labelledby="movie-match-results-heading"
      className="mx-auto mb-12 w-full max-w-6xl px-4"
    >
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <Sparkles
              className="h-5 w-5 text-green-400"
              aria-hidden="true"
            />

            <h2
              id="movie-match-results-heading"
              className="text-2xl font-bold text-white"
            >
              Your AI Movie Matches
            </h2>
          </div>

          <p className="mt-2 text-zinc-400">
            Based on:{" "}
            <span className="font-medium text-green-400">
              "{query}"
            </span>
          </p>
        </div>

        <button
          type="button"
          onClick={onBack}
          className="flex items-center justify-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-3 font-semibold text-white transition hover:border-green-500 hover:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-green-400 focus:ring-offset-2 focus:ring-offset-zinc-950"
        >
          <ArrowLeft className="h-5 w-5" aria-hidden="true" />
          Back to Popular Movies
        </button>
      </div>

      {movies.length === 0 ? (
        <div
          role="status"
          className="rounded-2xl border border-zinc-800 bg-zinc-900 p-8 text-center"
        >
          <Film
            className="mx-auto mb-4 h-10 w-10 text-zinc-500"
            aria-hidden="true"
          />

          <h3 className="text-lg font-semibold text-white">
            No close matches found
          </h3>

          <p className="mt-2 text-zinc-400">
            Try describing a genre, mood, favourite movie, or theme.
          </p>

          <button
            type="button"
            onClick={onBack}
            className="mt-6 rounded-xl bg-green-500 px-5 py-3 font-semibold text-black transition hover:bg-green-400 focus:outline-none focus:ring-2 focus:ring-green-300 focus:ring-offset-2 focus:ring-offset-zinc-900"
          >
            Browse Popular Movies
          </button>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {movies.map((movie, index) => (
            <article
              key={movie.id}
              className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 shadow-lg transition hover:-translate-y-1 hover:border-green-500/50"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={movie.image}
                  alt={`${movie.title} poster`}
                  className="h-full w-full object-cover"
                />

                {index === 0 && (
                  <div className="absolute left-3 top-3 rounded-full bg-green-500 px-3 py-1 text-xs font-bold text-black">
                    Best Match
                  </div>
                )}
              </div>

              <div className="p-5">
                <h3 className="text-xl font-bold text-white">
                  {movie.title}
                </h3>

                <div className="mt-3 flex flex-wrap gap-4 text-sm text-zinc-400">
                  <span>{movie.year}</span>

                  <span className="flex items-center gap-1">
                    <Star
                      className="h-4 w-4 text-yellow-400"
                      aria-hidden="true"
                    />
                    {movie.rating}
                  </span>

                  <span className="flex items-center gap-1">
                    <Clock
                      className="h-4 w-4 text-green-400"
                      aria-hidden="true"
                    />
                    {movie.runtime} min
                  </span>
                </div>

                <p className="mt-4 line-clamp-3 text-sm leading-6 text-zinc-400">
                  {movie.description}
                </p>

                <button
                  type="button"
                  onClick={() => onMovieSelect(movie)}
                  className="mt-5 w-full rounded-xl border border-green-500/50 bg-green-500/10 px-4 py-3 font-semibold text-green-400 transition hover:bg-green-500 hover:text-black focus:outline-none focus:ring-2 focus:ring-green-400 focus:ring-offset-2 focus:ring-offset-zinc-900"
                >
                  View Movie Details
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}