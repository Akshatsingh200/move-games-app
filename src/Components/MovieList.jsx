import React, { useEffect, useState } from "react";
import MovieCard from "./MovieCard";

function MovieList({ search, category }) {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    fetch("https://api.tvmaze.com/shows")
      .then((res) => res.json())
      .then((data) => setMovies(data));
  }, []);

  const filteredMovies = movies.filter((movie) => {
    const name = movie.name || "";
    const searchText = search || "";

    const matchSearch = name.toLowerCase().includes(searchText.toLowerCase());

    let matchCategory = true;

    if (category === "tv") matchCategory = movie.type === "Scripted";
    if (category === "movie") matchCategory = movie.type === "Animation";
    if (category === "game") matchCategory = movie.type === "Game Show";

    return matchSearch && matchCategory;
  });

  return (
    <div className="movies">
      {filteredMovies.map((movie, index) => (
        <MovieCard key={index} movie={movie} />
      ))}
    </div>
  );
}

export default MovieList;
