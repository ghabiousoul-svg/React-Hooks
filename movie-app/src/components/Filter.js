import React from "react";

function Filter({ setTitle, setRating }) {
  return (
    <div style={{ margin: "20px" }}>
      <input
        type="text"
        placeholder="Filter by title"
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        type="number"
        placeholder="Filter by rating"
        onChange={(e) => setRating(e.target.value)}
        style={{ marginLeft: "10px" }}
      />
    </div>
  );
}

export default Filter;
