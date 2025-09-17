import React, { useState, useEffect } from "react";

function App() {
  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);

  // Fetch movies from backend
  useEffect(() => {
  fetch("http://localhost:3000/api/movies") // full backend URL
    .then(res => res.json())
    .then(data => setMovies(data))
    .catch(err => console.error(err));
}, []);


  // If a movie is selected, show details page
  if (selectedMovie) {
    return (
      <div style={{ padding: "20px" }}>
        <h1>{selectedMovie.title}</h1>
        <p><b>Director:</b> {selectedMovie.director}</p>
        <p><b>Year:</b> {selectedMovie.year}</p>
        <p><b>Rating:</b> {selectedMovie.rating}/10</p>
        <button onClick={() => setSelectedMovie(null)}>⬅ Back to Movies</button>
      </div>
    );
  }

  // Movies list page
  return (
    <div style={{ padding: "20px" }}>
      <h1>Movies</h1>
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
        gap: "20px"
      }}>
        {movies.map((movie) => (
          <div
            key={movie.id}
            onClick={() => setSelectedMovie(movie)}
            style={{
              border: "1px solid #ddd",
              borderRadius: "8px",
              padding: "15px",
              cursor: "pointer",
              background: "#fafafa",
              boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
            }}
          >
            <h3>{movie.title}</h3>
            {movie.tagline && <p><i>{movie.tagline}</i></p>}
            {movie.vote_average && <p>⭐ {movie.vote_average}/10</p>}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
