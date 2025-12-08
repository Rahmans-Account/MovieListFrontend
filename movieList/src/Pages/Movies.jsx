// pages/MoviesPage.jsx
import { useState, useEffect } from "react";
import MovieCard from "../components/MovieCard";
import axios from "axios";

export default function Movies() {
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("");
  const [activeGenre, setActiveGenre] = useState("All");

  const genres = [
    "All",
    "Action",
    "Adventure",
    "Comedy",
    "Crime",
    "Drama",
    "Music",
    "Mystery",
    "Romance",
    "Sci-Fi",
    "Thriller",
    "Animation",
  ];

  useEffect(() => {
    fetchMovies();
  }, [search, activeGenre]);

  async function fetchMovies() {
    try {
      const params = {};

      if (search) params.search = search;
      if (activeGenre !== "All") params.genre = activeGenre;

      const res = await axios.get("http://localhost:5050/api/movies", {
        params,
      });

      setMovies(res.data);
    } catch (err) {
      console.error("Fetch error", err);
    }
  }

  return (
    <div className="min-h-screen bg-black text-white w-full px-8 pt-10 pb-20">
      <h1 className="text-4xl font-bold mb-2">Discover Movies</h1>
      <p className="text-gray-400 mb-8">
        Browse, rate, and review your favorite films
      </p>

      {/* Search */}
      <div className="mb-6">
        <div className="flex items-center bg-[#0f0f0f] border border-[#1d1d1d] rounded-xl px-4 py-3 max-w-md">
          <input
            className="bg-transparent outline-none ml-2 flex-1"
            placeholder="Search movies..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Genres */}
      <div className="flex flex-wrap gap-3 mb-8">
        {genres.map((g) => (
          <button
            key={g}
            onClick={() => setActiveGenre(g)}
            className={
              "px-4 py-2 rounded-full border text-sm " +
              (activeGenre === g
                ? "bg-yellow-500 text-black border-yellow-500"
                : "bg-[#0f0f0f] border-[#1d1d1d] text-white")
            }
          >
            {g}
          </button>
        ))}
      </div>

      {/* Movie Grid */}
      <div className="grid grid-cols-6 gap-6 w-full">
        {movies.map((m) => (
          <MovieCard
            key={m._id}
            id={m._id}
            title={m.title}
            img={m.posterUrl}
            year={m.releaseYear}
            genres={m.genres}
            rating={m.averageRating}
            runtime={m.runtime}
          />
        ))}
      </div>
    </div>
  );
}
