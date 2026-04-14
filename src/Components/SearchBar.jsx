import React from "react";

function Search(props) {
  function handleChange(e) {
    props.setSearch(e.target.value);
  }

  return (
    <div>
      <input
        type="text"
        placeholder="Search movies..."
        onChange={handleChange}
      />
    </div>
  );
}

export default Search;
