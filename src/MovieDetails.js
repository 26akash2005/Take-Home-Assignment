import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    fetch(`/api/movies/${id}`)
      .then(res => res.json())
      .then(data => setMovie(data));
  }, [id]);

  if (!movie) return <p>Loading...</p>;

  return (
  <div className="details-container">
    <h1 className="fade fade-1">{movie.title}</h1>

    <p className="fade fade-2">
      <strong>Release Date:</strong>{" "}
      {movie.release_date
        ? new Date(movie.release_date).toLocaleDateString()
        : "Not Available"}
    </p>

    <p className="fade fade-3">
      <strong>Runtime:</strong> {movie.runtime} minutes
    </p>

    <p className="fade fade-4">
      <strong>Overview:</strong> {movie.overview}
    </p>

    <Link to="/" className="back-button fade fade-5">
      ⬅ Back to Movies
    </Link>
  </div>
);
}

export default MovieDetails;