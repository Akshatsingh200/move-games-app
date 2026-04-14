import React, { useState } from "react";
import Navbar from "./Components/Navbar";
import MovieList from "./Components/MovieList";

function App() {
  const [search, setSearch] = useState("");

  return (
    <>
      <Navbar setSearch={setSearch} />
      <MovieList search={search} />
    </>
  );
}

export default App;
