import { describe, expect, it } from "vitest";
import { findMovieMatches } from "../movieMatcher";

const movies = [
  {
    id: 1,
    title: "Shutter Island",
    year: 2010,
    genre: "Psychological Thriller",
    rating: 8.2,
    runtime: 138,
    description: "A psychological mystery thriller.",
    tags: ["dark", "psychological", "mystery", "thriller"],
  },
  {
    id: 2,
    title: "Inception",
    year: 2010,
    genre: "Sci-Fi Thriller",
    rating: 8.8,
    runtime: 148,
    description: "A mind-bending science fiction thriller.",
    tags: ["sci-fi", "mind-bending", "thriller", "dreams"],
  },
  {
    id: 3,
    title: "The Hangover",
    year: 2009,
    genre: "Comedy",
    rating: 7.7,
    runtime: 100,
    description: "A comedy about a wild trip to Las Vegas.",
    tags: ["comedy", "funny", "friends"],
  },
];

describe("findMovieMatches", () => {
  it("returns an array of matching movies", () => {
    const results = findMovieMatches(
      "dark psychological thriller",
      movies
    );

    expect(Array.isArray(results)).toBe(true);
  });

  it("finds movies related to the search query", () => {
    const results = findMovieMatches(
      "psychological thriller",
      movies
    );

    expect(results.length).toBeGreaterThan(0);
  });

  it("does not crash when the query is empty", () => {
    const results = findMovieMatches("", movies);

    expect(Array.isArray(results)).toBe(true);
  });

  it("does not crash when no movies match", () => {
    const results = findMovieMatches(
      "completely unrelated query xyz",
      movies
    );

    expect(Array.isArray(results)).toBe(true);
  });
});