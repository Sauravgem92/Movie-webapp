import MovieCard from "../components/MovieCard";
import { useState } from "react";
import "../css/Home.css"

function Home() {
  const [searchQuery, setSearchQuery] = useState("");

  const movies = [
    { id: 1, title: "Inception", genre: "Sci-Fi", release_date: "2010-07-16" },
    {
      id: 2,
      title: "Interstellar",
      genre: "Sci-Fi",
      release_date: "2014-11-07",
    },
    {
      id: 3,
      title: "The Dark Knight",
      genre: "Action",
      release_date: "2008-07-18",
    },
    {
      id: 4,
      title: "Pulp Fiction",
      genre: "Crime",
      release_date: "1994-10-14",
    },
  ];

    function handleSearch(e) {
        e.preventDefault();
        alert("SearchQuery: " + searchQuery);
        setSearchQuery(searchQuery);
    }

  return (
    <div className="home">
      <form onSubmit={handleSearch} className="search-form">
        <input
          type="text"
          placeholder="Search for a movie..."
          className="search-input"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button type="submit" className="search-button">
          Search
        </button>
      </form>

      <div className="movies-grid">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
}

export default Home;
