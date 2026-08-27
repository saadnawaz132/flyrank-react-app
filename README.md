# MovieVault — AI Movie Discovery

MovieVault is an AI-enhanced movie discovery application that helps users find movies based on natural-language descriptions of what they feel like watching. Instead of requiring users to choose from fixed genres or filters, users can describe a mood, theme, favourite movie, genre, or viewing preference and receive AI-generated recommendations. I chose this idea because movie discovery is often frustrating when users know the kind of experience they want but do not know exactly which movie to search for.

## Live Application

Production URL:

https://flyrank-react-app-tau.vercel.app/

## Repository

GitHub:

https://github.com/saadnawaz132/flyrank-react-app

## Features

- AI-powered natural-language movie discovery
- Search by mood, genre, theme, favourite movie, or viewing preference
- Popular movie catalogue
- Movie detail modal
- Movie matching from the local movie dataset
- Loading state during AI requests
- User-friendly error messages
- Keyboard-accessible interactive controls
- Responsive layout for desktop and mobile
- Server-side Gemini API integration
- API key stored securely as an environment variable

## Tech Stack

- React
- Vite
- JavaScript
- Tailwind CSS
- Lucide React
- Gemini API
- Vercel
- GitHub
- Vitest

## Project Architecture

```text
src/
├── components/
│   ├── AIMovieSearch.jsx
│   └── MovieMatchResults.jsx
│
├── data/
│   └── movies.js
│
├── lib/
│   └── movieMatcher.js
│
├── App.jsx
└── main.jsx

api/
└── gemini.js