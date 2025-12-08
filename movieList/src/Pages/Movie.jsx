import React, { useState, useEffect } from "react";
import { ArrowLeft, Calendar, Clock, Film } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

export default function Movie() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    async function fetchMovie() {
      try {
        const res = await axios.get(`http://localhost:5050/api/movies/${id}`);
        setMovie(res.data);
      } catch (err) {
        console.log(err);
      }
    }
    fetchMovie();
  }, [id]);

  if (!movie) return <div className="min-h-screen bg-black" />;

  return (
    <div className="relative text-white min-h-screen bg-black">
      {/* Back Button */}
      <button
        onClick={() => navigate("/movies")}
        className="absolute top-6 left-6 flex gap-2 items-center 
        bg-black/40 backdrop-blur-sm px-3 py-2 rounded-lg 
        hover:bg-black/60 transition z-20 text-sm"
      >
        <ArrowLeft size={16} />
        <span className="hidden sm:block">Back</span>
      </button>

      {/* BACKDROP */}
      <div
        className="absolute inset-0 h-[50vh] bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${movie.backdropUrl})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/80 to-black" />
      </div>

      {/* ===== HERO ROW (everything starts here) ===== */}
      <div className="relative z-10 w-full pl-20 pr-4 pt-[35vh]">
        <div className="flex gap-10 items-start">
          {/* poster with glossy highlight */}
          <div className="relative w-60 md:w-[300px]">
            <img
              src={movie.posterUrl}
              alt={movie.title}
              className="w-full rounded-2xl shadow-2xl object-cover border border-white/10"
            />

            {/* reflection highlight */}
            <div
              className="absolute inset-0 rounded-2xl pointer-events-none"
              style={{
                background:
                  "linear-gradient(45deg, rgba(0,0,255,0.15) 0%, rgba(0,0,255,0) 40%)",
              }}
            />
          </div>

          {/* everything beside poster */}
          <div className="pt-2 flex-1">
            <h1 className="font-bold text-3xl md:text-4xl mb-3">
              {movie.title}
            </h1>

            <div className="flex flex-wrap gap-6 text-sm md:text-base opacity-90 mb-6">
              <span className="flex items-center gap-2">
                <Calendar size={18} /> {movie.releaseYear}
              </span>
              <span className="flex items-center gap-2">
                <Clock size={18} /> {movie.runtime}
              </span>
              <span className="flex items-center gap-2">
                <Film size={18} /> {movie.director}
              </span>
            </div>

            {/* genres */}
            <div className="flex gap-2 flex-wrap mb-6">
              {movie.genres.map((g) => (
                <span
                  key={g}
                  className="bg-white/15 px-3 py-1 rounded-full text-xs md:text-sm"
                >
                  {g}
                </span>
              ))}
            </div>

            {/* rating */}
            <div className="flex items-center gap-2 text-yellow-400 text-lg mb-10">
              ⭐ {movie.averageRating}
              <span className="text-xs text-white/70">
                ({movie.ratingCount} ratings)
              </span>
            </div>

            {/* ===== Synopsis BELOW rating ===== */}
            <h2 className="text-xl font-semibold mb-2">Synopsis</h2>
            <p className="text-sm md:text-base text-white/80 leading-relaxed mb-10">
              {movie.overview}
            </p>

            {/* ===== Cast BELOW synopsis ===== */}
            <h2 className="text-xl font-semibold mb-3">Cast</h2>
            <div className="flex gap-2 flex-wrap text-xs md:text-sm mb-20">
              {movie.cast.map((c) => (
                <span key={c} className="bg-white/15 px-3 py-1 rounded-full">
                  {c}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
