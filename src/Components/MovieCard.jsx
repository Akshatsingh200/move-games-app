import React from "react";

function MovieCard(props) {
  const movie = props.movie;

  return (
    <div className="card">
      <img
        src={
          movie.image && movie.image.medium
            ? movie.image.medium
            : "https://via.placeholder.com/150"
        }
        alt="movie"
      />

      <p>{movie.name ? movie.name : "No Title"}</p>
    </div>
  );
}

export default MovieCard;
