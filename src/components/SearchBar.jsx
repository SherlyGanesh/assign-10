import React from "react";

function SearchBar({ search, setSearch }) {
  return (
    // Input field for searching products
    <input
      type="text"
      value={search}                         // controlled input: value comes from state
      onChange={(e) => setSearch(e.target.value)} // update search state on typing
      placeholder="Search products..."
      className="border p-2 rounded w-full md:w-1/3"
    />
  );
}

export default SearchBar;
