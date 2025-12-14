import { useNavigate } from "react-router-dom";
import { Star } from "lucide-react";
import Movie from "../Pages/Movie";
export default function Top10({ movies }) {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col gap-6 mt-8 w-full max-w-5xl px-4">

      {movies.map((movie) => (
        <div
          key={movie.rank}
          className="flex items-center bg-gray-800 rounded-lg p-4 cursor-pointer hover:bg-gray-700 transition transform duration-200"
          onClick={() => navigate(`/movie/${movie.m._id}`)}
        >
          <div className="flex-shrink-0 w-12 h-12 bg-yellow-400 rounded-xl flex items-center justify-center text-black font-bold text-lg">
            {movie.rank}
          </div>
          <img src={movie.m.posterUrl} alt={movie.m.title} className="w-24 h-36 object-cover rounded-lg flex-shrink-0" />

          <div className="flex flex-col ml-4">
            <h2 className="text-white font-bold text-lg mb-1">{movie.m.title} ({movie.m.releaseYear})</h2>
            <div className="flex items-center gap-2 mb-1">
              {[...Array(Math.round(movie.m.averageRating))].map((_, i) => (
                <Star key={i} size={20} className="text-yellow-400 fill-yellow-400" />
              ))}
              <span className="text-yellow-400 font-semibold text-sm">
                {movie.m.averageRating.toFixed(1)}
              </span>
            </div>
            <div className="flex flex-wrap gap-2 text-gray-400 text-sm">
              {movie.m.genres && movie.m.genres.map((genre) => (
                <span key={genre} className="bg-gray-700 rounded-full px-2 py-0.5">{genre}</span>
              ))}
            </div>
          </div>

        </div>
      ))}
    </div>
  );

}