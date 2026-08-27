import { useState } from "react";
import { Film, Sparkles } from "lucide-react";

import AIMovieSearch from "./components/AIMovieSearch";
import MovieMatchResults from "./components/MovieMatchResults";
import { movies } from "./data/movies";
import { findMovieMatches } from "./lib/movieMatcher";

function App() {
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [movieMatches, setMovieMatches] = useState([]);

  function handleAISearch(query, aiResult) {
    const matches = findMovieMatches(query, movies);

    setSearchQuery(query);
    setMovieMatches(matches);

    console.log("Gemini AI response:", aiResult);
  }

  function handleBackToPopularMovies() {
    setSearchQuery("");
    setMovieMatches([]);
    setSelectedMovie(null);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  return (
    <main className="min-h-screen bg-zinc-950 text-white">
      {/* Header */}
      <header className="border-b border-zinc-800 bg-zinc-950/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5">
          <button
            type="button"
            onClick={handleBackToPopularMovies}
            className="flex items-center gap-3 text-left focus:outline-none focus:ring-2 focus:ring-green-400 focus:ring-offset-2 focus:ring-offset-zinc-950"
            aria-label="Go back to MovieVault home"
          >
            <div className="rounded-xl bg-green-500 p-2">
              <Film
                className="h-6 w-6 text-black"
                aria-hidden="true"
              />
            </div>

            <div>
              <h1 className="text-xl font-bold">MovieVault</h1>
              <p className="text-xs text-zinc-400">
                Discover your next favourite movie
              </p>
            </div>
          </button>

          <div className="flex items-center gap-2 text-sm text-green-400">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            AI Powered
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="border-b border-zinc-900 bg-gradient-to-b from-green-950/30 to-zinc-950 px-4 py-16">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-green-500/30 bg-green-500/10 px-4 py-2 text-sm text-green-400">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            AI Enhanced Movie Discovery
          </div>

          <h2 className="text-4xl font-bold tracking-tight sm:text-6xl">
            Find the perfect movie
            <span className="block text-green-400">
              for your mood.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-zinc-400">
            Tell MovieVault what you feel like watching. Our AI-powered movie
            matching experience helps you discover movies based on mood, genre,
            themes, and your favourite films.
          </p>
        </div>
      </section>

      {/* AI Search */}
      <div className="pt-10">
        <AIMovieSearch onSearch={handleAISearch} />

        <MovieMatchResults
          movies={movieMatches}
          query={searchQuery}
          onMovieSelect={setSelectedMovie}
          onBack={handleBackToPopularMovies}
        />
      </div>

      {/* Popular Movies - Only visible when not searching */}
      {!searchQuery && (
        <section
          aria-labelledby="popular-movies-heading"
          className="mx-auto max-w-6xl px-4 pb-16"
        >
          <h2
            id="popular-movies-heading"
            className="mb-6 text-2xl font-bold"
          >
            Popular Movies
          </h2>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {movies.map((movie) => (
              <button
                key={movie.id}
                type="button"
                onClick={() => setSelectedMovie(movie)}
                className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 text-left transition hover:-translate-y-1 hover:border-green-500/50 focus:outline-none focus:ring-2 focus:ring-green-400"
              >
                <img
                  src={movie.image}
                  alt={`${movie.title} poster`}
                  className="h-64 w-full object-cover"
                />

                <div className="p-4">
                  <h3 className="font-bold text-white">
                    {movie.title}
                  </h3>

                  <p className="mt-1 text-sm text-zinc-400">
                    {movie.year} · {movie.genre}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Movie Details Modal */}
      {selectedMovie && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          role="presentation"
          onMouseDown={() => setSelectedMovie(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="movie-modal-title"
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-zinc-700 bg-zinc-900 p-6 shadow-2xl"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2
                  id="movie-modal-title"
                  className="text-2xl font-bold text-white"
                >
                  {selectedMovie.title}
                </h2>

                <p className="mt-1 text-green-400">
                  {selectedMovie.genre} · {selectedMovie.year}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedMovie(null)}
                className="rounded-lg px-3 py-2 text-zinc-400 hover:bg-zinc-800 hover:text-white focus:outline-none focus:ring-2 focus:ring-green-400"
                aria-label="Close movie details"
              >
                ✕
              </button>
            </div>

            <img
              src={selectedMovie.image}
              alt={`${selectedMovie.title} poster`}
              className="mt-6 h-72 w-full rounded-xl object-cover"
            />

            <div className="mt-6 flex flex-wrap gap-3 text-sm">
              <span className="rounded-full bg-zinc-800 px-3 py-1">
                ⭐ {selectedMovie.rating}/10
              </span>

              <span className="rounded-full bg-zinc-800 px-3 py-1">
                ⏱ {selectedMovie.runtime} minutes
              </span>
            </div>

            <p className="mt-6 leading-7 text-zinc-300">
              {selectedMovie.description}
            </p>

            <div className="mt-6">
              <h3 className="font-semibold text-white">
                Why it matches your interests
              </h3>

              <p className="mt-2 text-zinc-400">
                This movie was selected because its genre, themes, and mood
                match the preferences you described.
              </p>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => setSelectedMovie(null)}
                className="flex-1 rounded-xl border border-zinc-700 px-4 py-3 font-semibold text-white transition hover:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-green-400"
              >
                Close
              </button>

              <button
                type="button"
                onClick={handleBackToPopularMovies}
                className="flex-1 rounded-xl bg-green-500 px-4 py-3 font-bold text-black transition hover:bg-green-400 focus:outline-none focus:ring-2 focus:ring-green-300"
              >
                Back to Popular Movies
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default App;