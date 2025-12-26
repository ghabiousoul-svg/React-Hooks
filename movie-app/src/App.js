import React, { useState } from "react";
import MovieList from "./components/MovieList";
import Filter from "./components/Filter";

function App() {
  const [movies, setMovies] = useState([
    {
      title: "Inception",
      description: "A mind-bending thriller",
      posterURL: "https://m.media-amazon.com/images/I/51nbVEuw1HL._AC_.jpg",
      rating: 5
    },
    {
      title: "Interstellar",
      description: "A space exploration movie",
      posterURL: "https://m.media-amazon.com/images/I/71y6XGJzX9L._AC_SL1024_.jpg",
      rating: 4
    }
  ]);

  const [titleFilter, setTitleFilter] = useState("");
  const [ratingFilter, setRatingFilter] = useState(0);

  const [newMovie, setNewMovie] = useState({
    title: "",
    description: "",
    posterURL: "",
    rating: 0
  });

  const addMovie = () => {
    setMovies([...movies, newMovie]);
    setNewMovie({ title: "", description: "", posterURL: "", rating: 0 });
  };

  const filteredMovies = movies.filter(
    (movie) =>
      movie.title.toLowerCase().includes(titleFilter.toLowerCase()) &&
      movie.rating >= ratingFilter
  );

  return (
    <div style={{ textAlign: "center" }}>
      <h1>🎬 Movie App</h1>

      <Filter setTitle={setTitleFilter} setRating={setRatingFilter} />

      <h2>Add Movie</h2>
      <input placeholder="Title" onChange={(e) => setNewMovie({ ...newMovie, title: e.target.value })} />
      <input placeholder="Description" onChange={(e) => setNewMovie({ ...newMovie, description: e.target.value })} />
      <input placeholder="Poster URL" onChange={(e) => setNewMovie({ ...newMovie, posterURL: e.target.value })} />
      <input type="number" placeholder="Rating" onChange={(e) => setNewMovie({ ...newMovie, rating: Number(e.target.value) })} />
      <br /><br />
      <button onClick={addMovie}>Add Movie</button>

      <MovieList movies={filteredMovies} />
    </div>
  );
}

export default App;
