import React from "react";

const Search = ({ searchFunction }) => {
  return (
    <div className="searchBar">
      <input
        type="text"
        placeholder="Search Country"
        onChange={searchFunction}
      />
    </div>
  );
};

export default Search;
