import React, { useEffect, useState } from "react";
import { Switch, Route, useHistory } from "react-router-dom";
import MovieDetails from "./MovieDetails";
import "./App.css";

function App() {
  const [movies, setMovies] = useState([]);
  const history = useHistory();

  useEffect(() => {
    fetch("/api/movies")
      .then(res => res.json())
      .then(data => setMovies(data));
  }, []);

  return (
    <div className="app">
      {/* Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="background-video"
      >
        <source src="/videos/bg.mp4" type="video/mp4" />
      </video>

      {/* Gradient Overlay */}
      <div className="overlay"></div>

      {/* App Content */}
      <div className="content">
        <Switch>
          {/* Home Page */}
          <Route exact path="/">
            <div className="container">
              <h1>Movies</h1>

              <div className="movie-grid">
                {movies.map(movie => (
                  <div
  key={movie.id}
  className="movie-card"
  onClick={() => history.push(`/movies/${movie.id}`)}
>
  <div>
    <h3>{movie.title}</h3>
    <p className="tagline">{movie.tagline}</p>
  </div>

  <p className="rating">⭐ {movie.vote_average} / 10</p>
</div>
                ))}
              </div>
            </div>
          </Route>

          {/* Details Page */}
          <Route path="/movies/:id">
            <div className="details-container">
              <MovieDetails />
            </div>
          </Route>
        </Switch>
      </div>
    </div>
  );
}

export default App;