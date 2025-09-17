const express = require("express");
const path = require("path");
const fs = require("fs");

const app = express();

const moviesFile = path.join(__dirname, "movies_metadata.json");

function loadMovies() {
  try {
    const raw = fs.readFileSync(moviesFile);
    const movies = JSON.parse(raw);
    return movies;
  } catch (err) {
    console.error("Error loading movies:", err);
    return [];
  }
}

// A test route to make sure the server is up.
app.get("/api/ping", (request, response) => {
  console.log("❇️ Received GET request to /api/ping");
  response.send("pong!");
});

// List movies
app.get("/api/movies", (request, response) => {
  console.log("❇️ Received GET request to /api/movies");
  const movies = loadMovies();
  // Return id, title, tagline, vote_average for list view
  const data = movies.map(m => ({
    id: m.id,
    title: m.title,
    tagline: m.tagline,
    vote_average: m.vote_average
  }));
  response.json({ data });
});

// Get single movie by ID
app.get("/api/movies/:id", (request, response) => {
  const id = request.params.id;
  console.log("❇️ Received GET request to /api/movies/" + id);
  const movies = loadMovies();
  const movie = movies.find(m => String(m.id) === String(id));
  if (!movie) {
    return response.status(404).json({ error: "Movie not found" });
  }
  response.json({ data: movie });
});

const isProduction = process.env.NODE_ENV === "production";

let port = 3000;
if (isProduction) {
  port = process.env.PORT || 3000;
  app.use(express.static(path.join(__dirname, "../build")));
  app.get("*", (req, res) => {
    res.sendFile(path.join(__dirname, "../build", "index.html"));
  });
} else {
  port = 3001;
  console.log("⚠️ Development mode: server listening on port", port);
}

// Start the listener!
const listener = app.listen(port, () => {
  console.log("❇️ Express server is running on port", listener.address().port);
});
