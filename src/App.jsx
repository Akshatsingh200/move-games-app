import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import MovieList from "./components/MovieList";
import Login from "./components/Login";

function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");

  return (
    <>
      <Navbar setSearch={setSearch} setCategory={setCategory} />

      <Routes>
        <Route path="/" element={<MovieList search={search} category={category} />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </>
  );
}

export default App;
