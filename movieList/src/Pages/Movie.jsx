// import React, { useState, useEffect } from "react";
// import { ArrowLeft, Calendar, Clock, Film } from "lucide-react";
// import { useNavigate, useParams } from "react-router-dom";
// import axios from "axios";

// export default function Movie() {
//   const navigate = useNavigate();
//   const { id } = useParams();
//   const [movie, setMovie] = useState(null);

//   useEffect(() => {
//     async function fetchMovie() {
//       try {
//         const res = await axios.get(`http://localhost:5050/api/movies/${id}`);
//         setMovie(res.data);
//       } catch (err) {
//         console.log(err);
//       }
//     }
//     fetchMovie();
//   }, [id]);

//   if (!movie) return <div className="min-h-screen bg-black" />;

//   return (
//     <div className="relative text-white min-h-screen bg-black">
//       {/* Back Button */}
//       <button
//         onClick={() => navigate("/movies")}
//         className="absolute top-6 left-6 flex gap-2 items-center 
//         bg-black/40 backdrop-blur-sm px-3 py-2 rounded-lg 
//         hover:bg-black/60 transition z-20 text-sm"
//       >
//         <ArrowLeft size={16} />
//         <span className="hidden sm:block">Back</span>
//       </button>

//       {/* BACKDROP */}
//       <div
//         className="absolute inset-0 h-[50vh] bg-cover bg-center bg-no-repeat"
//         style={{ backgroundImage: `url(${movie.backdropUrl})` }}
//       >
//         <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/80 to-black" />
//       </div>

//       {/* ===== HERO ROW (everything starts here) ===== */}
//       <div className="relative z-10 w-full pl-20 pr-4 pt-[35vh]">
//         <div className="flex gap-10 items-start">
//           {/* poster with glossy highlight */}
//           <div className="relative w-60 md:w-[300px]">
//             <img
//               src={movie.posterUrl}
//               alt={movie.title}
//               className="w-full rounded-2xl shadow-2xl object-cover border border-white/10"
//             />

//             {/* reflection highlight */}
//             <div
//               className="absolute inset-0 rounded-2xl pointer-events-none"
//               style={{
//                 background:
//                   "linear-gradient(45deg, rgba(0,0,255,0.15) 0%, rgba(0,0,255,0) 40%)",
//               }}
//             />
//           </div>

//           {/* everything beside poster */}
//           <div className="pt-2 flex-1">
//             <h1 className="font-bold text-3xl md:text-4xl mb-3">
//               {movie.title}
//             </h1>

//             <div className="flex flex-wrap gap-6 text-sm md:text-base opacity-90 mb-6">
//               <span className="flex items-center gap-2">
//                 <Calendar size={18} /> {movie.releaseYear}
//               </span>
//               <span className="flex items-center gap-2">
//                 <Clock size={18} /> {movie.runtime}
//               </span>
//               <span className="flex items-center gap-2">
//                 <Film size={18} /> {movie.director}
//               </span>
//             </div>

//             {/* genres */}
//             <div className="flex gap-2 flex-wrap mb-6">
//               {movie.genres.map((g) => (
//                 <span
//                   key={g}
//                   className="bg-white/15 px-3 py-1 rounded-full text-xs md:text-sm"
//                 >
//                   {g}
//                 </span>
//               ))}
//             </div>

//             {/* rating */}
//             <div className="flex items-center gap-2 text-yellow-400 text-lg mb-10">
//               ⭐ {movie.averageRating}
//               <span className="text-xs text-white/70">
//                 ({movie.ratingCount} ratings)
//               </span>
//             </div>

//             {/* ===== Synopsis BELOW rating ===== */}
//             <h2 className="text-xl font-semibold mb-2">Synopsis</h2>
//             <p className="text-sm md:text-base text-white/80 leading-relaxed mb-10">
//               {movie.overview}
//             </p>

//             {/* ===== Cast BELOW synopsis ===== */}
//             <h2 className="text-xl font-semibold mb-3">Cast</h2>
//             <div className="flex gap-2 flex-wrap text-xs md:text-sm mb-20">
//               {movie.cast.map((c) => (
//                 <span key={c} className="bg-white/15 px-3 py-1 rounded-full">
//                   {c}
//                 </span>
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
import React, { useState, useEffect } from "react";
import { ArrowLeft, Calendar, Clock, Film, Star, User } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

// ── community reviews section ─────────────────────────────────────────────────
function CommunityReviews({ movieId }) {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get(`http://localhost:5050/api/movies/${movieId}/reviews`)
      .then((r) => setReviews(r.data?.reviews || []))
      .catch(console.log)
      .finally(() => setLoading(false));
  }, [movieId]);

  return (
    <div className="w-full pl-20 pr-4 mt-10 mb-6">
      <div className="w-full max-w-4xl">
        <div className="flex items-center gap-3 mb-6">
          <h2 className="text-xl font-semibold text-white">Community Reviews</h2>
          {!loading && (
            <span className="text-xs text-gray-500 bg-white/5 border border-white/10 px-2.5 py-1 rounded-full">
              {reviews.length} {reviews.length === 1 ? "review" : "reviews"}
            </span>
          )}
        </div>

        {loading && (
          <div className="flex items-center gap-3 text-gray-600 text-sm py-6">
            <div className="w-4 h-4 rounded-full border border-yellow-500 border-t-transparent animate-spin" />
            Loading reviews…
          </div>
        )}

        {!loading && reviews.length === 0 && (
          <div className="border border-white/[0.06] rounded-xl px-6 py-10 text-center">
            <p className="text-gray-500 text-sm">
              No reviews yet — be the first to rate this film.
            </p>
          </div>
        )}

        {!loading && reviews.length > 0 && (
          <div className="flex flex-col gap-3">
            {reviews.map((r, i) => (
              <div
                key={r._id}
                className="bg-[#0f0f0f] border border-white/[0.07] rounded-xl px-5 py-4 flex gap-4"
                style={{
                  animation: "fadeUp 0.35s ease both",
                  animationDelay: `${i * 50}ms`,
                }}
              >
                {/* avatar */}
                <div className="w-9 h-9 rounded-full bg-yellow-500/15 border border-yellow-500/25 flex items-center justify-center flex-shrink-0">
                  <span className="text-yellow-400 text-sm font-bold uppercase">
                    {r.user?.username?.[0] ?? "?"}
                  </span>
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 flex-wrap mb-1">
                    <span className="text-white text-sm font-semibold">
                      {r.user?.username ?? "Anonymous"}
                    </span>

                    {/* dot-strip rating */}
                    <div className="flex items-center gap-0.5">
                      {[...Array(10)].map((_, i) => (
                        <div
                          key={i}
                          className={`w-1.5 h-1.5 rounded-full ${
                            i < r.rating ? "bg-yellow-400" : "bg-white/10"
                          }`}
                        />
                      ))}
                      <span className="text-yellow-400 text-xs font-bold ml-2">
                        {r.rating}/10
                      </span>
                    </div>

                    <span className="text-gray-600 text-xs ml-auto">
                      {new Date(r.createdAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </span>
                  </div>

                  {r.text && (
                    <p className="text-gray-400 text-sm leading-relaxed">
                      {r.text}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ── main movie page ────────────────────────────────────────────────────────────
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
    <>
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(12px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>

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

        {/* HERO ROW */}
        <div className="relative z-10 w-full pl-20 pr-4 pt-[35vh]">
          <div className="flex gap-10 items-start">
            {/* poster */}
            <div className="relative w-60 md:w-[300px]">
              <img
                src={movie.posterUrl}
                alt={movie.title}
                className="w-full rounded-2xl shadow-2xl object-cover border border-white/10"
              />
              <div
                className="absolute inset-0 rounded-2xl pointer-events-none"
                style={{
                  background:
                    "linear-gradient(45deg, rgba(0,0,255,0.15) 0%, rgba(0,0,255,0) 40%)",
                }}
              />
            </div>

            {/* details */}
            <div className="pt-2 flex-1">
              <h1 className="font-bold text-3xl md:text-4xl mb-3">{movie.title}</h1>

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

              <div className="flex items-center gap-2 text-yellow-400 text-lg mb-10">
                ⭐ {movie.averageRating}
                <span className="text-xs text-white/70">
                  ({movie.ratingCount} ratings)
                </span>
              </div>

              <h2 className="text-xl font-semibold mb-2">Synopsis</h2>
              <p className="text-sm md:text-base text-white/80 leading-relaxed mb-10">
                {movie.overview}
              </p>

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

        {/* COMMUNITY REVIEWS */}
        <CommunityReviews movieId={id} />
      </div>
    </>
  );
}