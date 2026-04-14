import React from "react";
import { useNavigate } from "react-router-dom";

function Navbar({ setSearch, setCategory }) {
  const navigate = useNavigate();

  return (
    <div className="navbar">
      <h2>Movies & Games</h2>

      <ul className="nav-links">
        <li
          onClick={() => {
            setCategory("all");
            navigate("/");
          }}
        >
          Home
        </li>
        <li
          onClick={() => {
            setCategory("tv");
            navigate("/");
          }}
        >
          TV Shows
        </li>
        <li
          onClick={() => {
            setCategory("movie");
            navigate("/");
          }}
        >
          Movies
        </li>
        <li
          onClick={() => {
            setCategory("game");
            navigate("/");
          }}
        >
          Games
        </li>
      </ul>

      <div className="right">
        <input
          type="text"
          placeholder="Search..."
          onChange={(e) => setSearch(e.target.value)}
        />

        <button onClick={() => navigate("/login")}>Login</button>
      </div>
    </div>
  );
}

export default Navbar;
