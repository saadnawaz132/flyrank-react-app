import { useState } from "react";
import { Sparkles, Search, LoaderCircle } from "lucide-react";

export default function AIMovieSearch({ onSearch }) {
  const [query, setQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();

    const trimmedQuery = query.trim();

    if (!trimmedQuery) {
      setError("Please describe what you would like to watch.");
      return;
    }

    setError("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/gemini", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          query: trimmedQuery,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || `Gemini request failed with status ${response.status}.`
        );
      }

      if (!data.result) {
        throw new Error("Gemini returned an empty response.");
      }

      console.log("Gemini AI response:", data.result);

      onSearch(trimmedQuery, data.result);
    } catch (error) {
      console.error("Gemini error:", error);

      setError(
        error instanceof Error
          ? error.message
          : "Unknown Gemini error occurred."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section
      aria-labelledby="ai-search-heading"
      className="mx-auto mb-12 w-full max-w-4xl px-4"
    >
      <div className="rounded-2xl border border-green-500/30 bg-zinc-900/80 p-6 shadow-xl backdrop-blur">
        <div className="mb-5 flex items-center gap-3">
          <div className="rounded-xl bg-green-500/15 p-3">
            <Sparkles
              className="h-6 w-6 text-green-400"
              aria-hidden="true"
            />
          </div>

          <div>
            <h2
              id="ai-search-heading"
              className="text-xl font-bold text-white sm:text-2xl"
            >
              AI Movie Match
            </h2>

            <p className="mt-1 text-sm text-zinc-400">
              Describe what you feel like watching and get personalised
              matches.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <label
            htmlFor="ai-movie-query"
            className="mb-2 block font-medium text-zinc-200"
          >
            What would you like to watch?
          </label>

          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              id="ai-movie-query"
              type="text"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Example: A dark psychological thriller like Shutter Island"
              className="min-h-12 flex-1 rounded-xl border border-zinc-700 bg-zinc-950 px-4 text-white outline-none transition placeholder:text-zinc-500 focus:border-green-400 focus:ring-2 focus:ring-green-400/30"
              aria-describedby={error ? "ai-search-error" : undefined}
              aria-invalid={Boolean(error)}
              disabled={isLoading}
            />

            <button
              type="submit"
              disabled={isLoading}
              className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#008236] px-6 font-semibold text-white transition hover:bg-[#006b2b] focus:outline-none focus:ring-2 focus:ring-green-400 focus:ring-offset-2 focus:ring-offset-zinc-900 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isLoading ? (
                <>
                  <LoaderCircle
                    className="h-5 w-5 animate-spin"
                    aria-hidden="true"
                  />
                  Finding movies...
                </>
              ) : (
                <>
                  <Search className="h-5 w-5" aria-hidden="true" />
                  Find Matches
                </>
              )}
            </button>
          </div>

          {error && (
            <p
              id="ai-search-error"
              role="alert"
              className="mt-3 break-words text-sm text-red-400"
            >
              {error}
            </p>
          )}
        </form>

        <p className="mt-4 text-xs text-zinc-400">
          Try describing a genre, mood, favourite movie, time period, or
          preferred runtime.
        </p>
      </div>
    </section>
  );
}