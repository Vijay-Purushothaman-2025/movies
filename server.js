const express = require("express");
const path = require("path");
const app = express();
const PORT = process.env.PORT || 3000;

// Fake movie data
const movies = [
  { id: 1, title: "Inception", director: "Christopher Nolan", year: 2010, rating: 8.8 },
  { id: 2, title: "Interstellar", director: "Christopher Nolan", year: 2014, rating: 8.6 },
  { id: 3, title: "The Dark Knight", director: "Christopher Nolan", year: 2008, rating: 9.0 }
];

// List all movies
app.get("/api/movies", (req, res) => {
  res.json(movies);
});

// Get details of a single movie by ID
app.get("/api/movies/:id", (req, res) => {
  const movieId = parseInt(req.params.id, 10);
  const movie = movies.find(m => m.id === movieId);

  if (!movie) {
    return res.status(404).json({ error: "Movie not found" });
  }

  res.json(movie);
});

// Serve static frontend from build/
app.use(express.static(path.join(__dirname, "build")));

// Fallback for React Router (SPA)
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "build", "index.html"));
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
