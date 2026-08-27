export function findMovieMatches(query, movies) {
  const normalizedQuery = query.toLowerCase();

  const words = normalizedQuery
    .split(/\s+/)
    .filter((word) => word.length > 2);

  const scoredMovies = movies.map((movie) => {
    let score = 0;

    const searchableText = [
      movie.title,
      movie.genre,
      movie.description,
      ...movie.tags,
    ]
      .join(" ")
      .toLowerCase();

    words.forEach((word) => {
      if (searchableText.includes(word)) {
        score += 1;
      }
    });

    if (
      normalizedQuery.includes("dark") &&
      movie.tags.includes("dark")
    ) {
      score += 3;
    }

    if (
      normalizedQuery.includes("thriller") &&
      movie.tags.includes("thriller")
    ) {
      score += 3;
    }

    if (
      normalizedQuery.includes("space") &&
      movie.tags.includes("space")
    ) {
      score += 3;
    }

    if (
      normalizedQuery.includes("science fiction") &&
      movie.genre === "Science Fiction"
    ) {
      score += 3;
    }

    return {
      ...movie,
      matchScore: score,
    };
  });

  return scoredMovies
    .filter((movie) => movie.matchScore > 0)
    .sort((a, b) => b.matchScore - a.matchScore)
    .slice(0, 5);
}
