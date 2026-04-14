import React, { useEffect, useState } from "react";
import MovieCard from "./MovieCard";

function MovieList(props) {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    fetch("https://api.tvmaze.com/shows")
      .then((res) => res.json())
      .then((data) => setMovies(data));
  }, []);

  // simple filter
  const filteredMovies = movies.filter((movie) =>
    movie.name.toLowerCase().includes(props.search.toLowerCase()),
  );

  return (
    <div className="movies">
      {filteredMovies.map((movie, index) => (
        <MovieCard key={index} movie={movie} />
      ))}
    </div>
  );
}

export default MovieList;
