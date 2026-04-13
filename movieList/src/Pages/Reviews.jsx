import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Star } from "lucide-react";

export default function Reviews() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const token = localStorage.getItem("jwtToken");

  useEffect(() => {
    async function fetchMyReviews() {
      try {
        const res = await axios.get(
          "http://localhost:5050/api/movies/me/reviews",
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setReviews(res.data);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    }
    fetchMyReviews();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <p className="text-gray-400">Loading reviews...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white px-8 pt-10 pb-20">
      <h1 className="text-4xl font-bold mb-2">My Reviews</h1>
      <p className="text-gray-400 mb-8">All the movies you've rated and reviewed</p>

      {reviews.length === 0 ? (
        <div className="text-gray-500 mt-20 text-center">
          <p className="text-xl">No reviews yet.</p>
          <p className="text-sm mt-2">Go rate some movies!</p>
        </div>
      ) : (
        <div className="flex flex-col gap-5 max-w-4xl">
          {reviews.map((r) => (
            <div
              key={r._id}
              onClick={() => navigate(`/movie/${r.movie._id}`)}
              className="flex gap-5 bg-[#0f0f0f] border border-white/10 rounded-xl p-4 cursor-pointer hover:border-yellow-500/40 transition"
            >
              {/* Poster */}
              <img
                src={r.movie.posterUrl}
                alt={r.movie.title}
                className="w-16 h-24 object-cover rounded-lg flex-shrink-0"
              />

              {/* Info */}
              <div className="flex flex-col justify-between flex-1">
                <div>
                  <h2 className="font-semibold text-lg text-white">
                    {r.movie.title}
                    <span className="text-gray-400 font-normal text-sm ml-2">
                      ({r.movie.releaseYear})
                    </span>
                  </h2>

                  {/* User rating */}
                  <div className="flex items-center gap-1 mt-1 mb-2">
                    {[...Array(r.rating)].map((_, i) => (
                      <Star
                        key={i}
                        size={14}
                        className="text-yellow-400 fill-yellow-400"
                      />
                    ))}
                    <span className="text-yellow-400 text-sm font-semibold ml-1">
                      {r.rating}/10
                    </span>
                  </div>

                  {r.text && (
                    <p className="text-gray-300 text-sm leading-relaxed line-clamp-2">
                      {r.text}
                    </p>
                  )}
                </div>

                {/* Genres + date */}
                <div className="flex items-center justify-between mt-2">
                  <div className="flex gap-2 flex-wrap">
                    {r.movie.genres?.map((g) => (
                      <span
                        key={g}
                        className="bg-white/10 px-2 py-0.5 rounded-full text-xs text-gray-300"
                      >
                        {g}
                      </span>
                    ))}
                  </div>
                  <span className="text-gray-500 text-xs flex-shrink-0">
                    {new Date(r.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}