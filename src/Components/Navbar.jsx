import React from "react";
import "./navbar.css";

function Navbar(props) {
  function handleClick(type) {
    console.log("Category:", type);
  }

  return (
    <div className="navbar">
      <h2>Movies & Games app</h2>

      <ul className="nav-links">
        <li onClick={() => handleClick("all")}>Home</li>
        <li onClick={() => handleClick("tv")}>TV Shows</li>
        <li onClick={() => handleClick("movie")}>Movies</li>
        <li onClick={() => handleClick("game")}>Games</li>
      </ul>

      <input
        type="text"
        placeholder="Search..."
        onChange={(e) => props.setSearch(e.target.value)}
      />
    </div>
  );
}

export default Navbar;
