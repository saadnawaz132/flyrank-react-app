import { useState } from "react";

const movies = [
  {
    title: "Inception",
    genre: "Sci-Fi • Thriller",
    rating: "8.8",
    image:
      "https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg",
  },
  {
    title: "Interstellar",
    genre: "Sci-Fi • Drama",
    rating: "8.7",
    image:
      "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
  },
  {
    title: "The Dark Knight",
    genre: "Action • Crime",
    rating: "9.0",
    image:
      "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
  },
  {
    title: "Dune",
    genre: "Sci-Fi • Adventure",
    rating: "8.0",
    image:
      "https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg",
  },
  {
    title: "Oppenheimer",
    genre: "Drama • History",
    rating: "8.6",
    image:
      "https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg",
  },
];

function App() {
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [showSignIn, setShowSignIn] = useState(false);
  const [showLearnMore, setShowLearnMore] = useState(false);
  const [showAllMovies, setShowAllMovies] = useState(false);
  const [showTVShows, setShowTVShows] = useState(false);

  const scrollToMovies = () => {
    document.getElementById("movies")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  const scrollToHome = () => {
    document.getElementById("home")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <div className="min-h-screen bg-[#020617] text-white">

      {/* Header */}
      <header className="sticky top-0 z-40 flex items-center justify-between border-b border-slate-800 bg-[#020617]/95 px-8 py-5 backdrop-blur">
        <button
          onClick={scrollToHome}
          className="text-3xl font-bold transition hover:text-red-500"
        >
          MovieVault
        </button>

        <nav className="flex items-center gap-6">
          <button
            onClick={scrollToHome}
            className="text-gray-300 transition hover:text-white"
          >
            Home
          </button>

          <button
            onClick={scrollToMovies}
            className="text-gray-300 transition hover:text-white"
          >
            Movies
          </button>

          <button
            onClick={() => setShowTVShows(true)}
            className="text-gray-300 transition hover:text-white"
          >
            TV Shows
          </button>

          <button
            onClick={() => setShowSignIn(true)}
            className="rounded-lg bg-red-600 px-5 py-2 font-semibold transition hover:bg-red-700"
          >
            Sign In
          </button>
        </nav>
      </header>

      {/* Hero */}
      <main id="home">
        <section className="px-8 py-20">
          <div className="max-w-3xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-red-500">
              Welcome to MovieVault
            </p>

            <h2 className="text-6xl font-bold leading-tight">
              Discover Your Next
              <span className="block text-red-500">
                Favorite Movie
              </span>
            </h2>

            <p className="mt-6 max-w-2xl text-lg text-gray-400">
              Explore thousands of movies, discover trending titles,
              and find something amazing to watch tonight.
            </p>

            <div className="mt-8 flex gap-4">
              <button
                onClick={scrollToMovies}
                className="rounded-lg bg-red-600 px-6 py-3 font-semibold transition hover:bg-red-700"
              >
                Explore Movies
              </button>

              <button
                onClick={() => setShowLearnMore(true)}
                className="rounded-lg border border-gray-600 px-6 py-3 font-semibold transition hover:bg-gray-800"
              >
                Learn More
              </button>
            </div>
          </div>
        </section>

        {/* Trending Movies */}
        <section
          id="movies"
          className="px-8 pb-16"
        >
          <div className="mb-8 flex items-end justify-between">
            <div>
              <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-red-500">
                What's Popular
              </p>

              <h2 className="text-3xl font-bold">
                Trending Movies
              </h2>
            </div>

            <button
              onClick={() => setShowAllMovies(!showAllMovies)}
              className="text-sm font-semibold text-red-500 transition hover:text-red-400"
            >
              {showAllMovies ? "Show Less ↑" : "View All →"}
            </button>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
            {(showAllMovies ? movies : movies.slice(0, 5)).map((movie) => (
              <div
                key={movie.title}
                className="group overflow-hidden rounded-xl bg-slate-900 transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={movie.image}
                    alt={movie.title}
                    className="h-80 w-full object-cover transition duration-500 group-hover:scale-105"
                  />

                  <div className="absolute right-3 top-3 rounded-md bg-black/80 px-2 py-1 text-sm font-bold">
                    ⭐ {movie.rating}
                  </div>
                </div>

                <div className="p-4">
                  <h3 className="text-lg font-bold">
                    {movie.title}
                  </h3>

                  <p className="mt-1 text-sm text-gray-400">
                    {movie.genre}
                  </p>

                  <button
                    onClick={() => setSelectedMovie(movie)}
                    className="mt-4 w-full rounded-lg bg-slate-800 py-2 text-sm font-semibold transition hover:bg-red-600"
                  >
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Movie Details Modal */}
      {selectedMovie && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-6">
          <div className="relative w-full max-w-md rounded-2xl bg-slate-900 p-6 shadow-2xl">
            <button
              onClick={() => setSelectedMovie(null)}
              className="absolute right-4 top-3 text-2xl text-gray-400 hover:text-white"
            >
              ×
            </button>

            <img
              src={selectedMovie.image}
              alt={selectedMovie.title}
              className="mb-5 h-80 w-full rounded-xl object-cover"
            />

            <h2 className="text-3xl font-bold">
              {selectedMovie.title}
            </h2>

            <p className="mt-2 text-gray-400">
              {selectedMovie.genre}
            </p>

            <p className="mt-4 text-yellow-400">
              ⭐ {selectedMovie.rating} / 10
            </p>

            <p className="mt-4 leading-relaxed text-gray-300">
              Discover more about {selectedMovie.title}. This movie
              is one of the featured titles in MovieVault.
            </p>

            <button
              onClick={() => setSelectedMovie(null)}
              className="mt-6 w-full rounded-lg bg-red-600 py-3 font-semibold hover:bg-red-700"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Sign In Modal */}
      {showSignIn && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-6">
          <div className="w-full max-w-md rounded-2xl bg-slate-900 p-8">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">
                Sign In
              </h2>

              <button
                onClick={() => setShowSignIn(false)}
                className="text-2xl text-gray-400 hover:text-white"
              >
                ×
              </button>
            </div>

            <input
              type="email"
              placeholder="Email address"
              className="mt-6 w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 outline-none focus:border-red-500"
            />

            <input
              type="password"
              placeholder="Password"
              className="mt-4 w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 outline-none focus:border-red-500"
            />

            <button
              onClick={() => setShowSignIn(false)}
              className="mt-6 w-full rounded-lg bg-red-600 py-3 font-semibold hover:bg-red-700"
            >
              Sign In
            </button>
          </div>
        </div>
      )}

      {/* Learn More Modal */}
      {showLearnMore && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-6">
          <div className="w-full max-w-lg rounded-2xl bg-slate-900 p-8">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">
                About MovieVault
              </h2>

              <button
                onClick={() => setShowLearnMore(false)}
                className="text-2xl text-gray-400 hover:text-white"
              >
                ×
              </button>
            </div>

            <p className="mt-5 leading-relaxed text-gray-300">
              MovieVault is a movie discovery application where you
              can explore popular movies, check ratings, and view
              information about featured titles.
            </p>

            <button
              onClick={() => setShowLearnMore(false)}
              className="mt-6 rounded-lg bg-red-600 px-6 py-3 font-semibold hover:bg-red-700"
            >
              Got It
            </button>
          </div>
        </div>
      )}

      {/* TV Shows Modal */}
      {showTVShows && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-6">
          <div className="w-full max-w-md rounded-2xl bg-slate-900 p-8 text-center">
            <h2 className="text-2xl font-bold">
              TV Shows
            </h2>

            <p className="mt-4 text-gray-400">
              TV Shows section is coming soon to MovieVault.
            </p>

            <button
              onClick={() => setShowTVShows(false)}
              className="mt-6 rounded-lg bg-red-600 px-6 py-3 font-semibold hover:bg-red-700"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;