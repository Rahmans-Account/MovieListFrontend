// // import { useEffect, useState } from "react";
// // import { useNavigate } from "react-router-dom";
// // import axios from "axios";
// // import { Star } from "lucide-react";

// // export default function Reviews() {
// //   const [reviews, setReviews] = useState([]);
// //   const [loading, setLoading] = useState(true);
// //   const navigate = useNavigate();
// //   const token = localStorage.getItem("jwtToken");

// //   useEffect(() => {
// //     async function fetchMyReviews() {
// //       try {
// //         const res = await axios.get(
// //           "http://localhost:5050/api/movies/me/reviews",
// //           { headers: { Authorization: `Bearer ${token}` } }
// //         );
// //         setReviews(res.data);
// //       } catch (err) {
// //         console.log(err);
// //       } finally {
// //         setLoading(false);
// //       }
// //     }
// //     fetchMyReviews();
// //   }, []);

// //   if (loading) {
// //     return (
// //       <div className="min-h-screen bg-black flex items-center justify-center">
// //         <p className="text-gray-400">Loading reviews...</p>
// //       </div>
// //     );
// //   }

// //   return (
// //     <div className="min-h-screen bg-black text-white px-8 pt-10 pb-20">
// //       <h1 className="text-4xl font-bold mb-2">My Reviews</h1>
// //       <p className="text-gray-400 mb-8">All the movies you've rated and reviewed</p>

// //       {reviews.length === 0 ? (
// //         <div className="text-gray-500 mt-20 text-center">
// //           <p className="text-xl">No reviews yet.</p>
// //           <p className="text-sm mt-2">Go rate some movies!</p>
// //         </div>
// //       ) : (
// //         <div className="flex flex-col gap-5 max-w-4xl">
// //           {reviews.map((r) => (
// //             <div
// //               key={r._id}
// //               onClick={() => navigate(`/movie/${r.movie._id}`)}
// //               className="flex gap-5 bg-[#0f0f0f] border border-white/10 rounded-xl p-4 cursor-pointer hover:border-yellow-500/40 transition"
// //             >
// //               {/* Poster */}
// //               <img
// //                 src={r.movie.posterUrl}
// //                 alt={r.movie.title}
// //                 className="w-16 h-24 object-cover rounded-lg flex-shrink-0"
// //               />

// //               {/* Info */}
// //               <div className="flex flex-col justify-between flex-1">
// //                 <div>
// //                   <h2 className="font-semibold text-lg text-white">
// //                     {r.movie.title}
// //                     <span className="text-gray-400 font-normal text-sm ml-2">
// //                       ({r.movie.releaseYear})
// //                     </span>
// //                   </h2>

// //                   {/* User rating */}
// //                   <div className="flex items-center gap-1 mt-1 mb-2">
// //                     {[...Array(r.rating)].map((_, i) => (
// //                       <Star
// //                         key={i}
// //                         size={14}
// //                         className="text-yellow-400 fill-yellow-400"
// //                       />
// //                     ))}
// //                     <span className="text-yellow-400 text-sm font-semibold ml-1">
// //                       {r.rating}/10
// //                     </span>
// //                   </div>

// //                   {r.text && (
// //                     <p className="text-gray-300 text-sm leading-relaxed line-clamp-2">
// //                       {r.text}
// //                     </p>
// //                   )}
// //                 </div>

// //                 {/* Genres + date */}
// //                 <div className="flex items-center justify-between mt-2">
// //                   <div className="flex gap-2 flex-wrap">
// //                     {r.movie.genres?.map((g) => (
// //                       <span
// //                         key={g}
// //                         className="bg-white/10 px-2 py-0.5 rounded-full text-xs text-gray-300"
// //                       >
// //                         {g}
// //                       </span>
// //                     ))}
// //                   </div>
// //                   <span className="text-gray-500 text-xs flex-shrink-0">
// //                     {new Date(r.createdAt).toLocaleDateString()}
// //                   </span>
// //                 </div>
// //               </div>
// //             </div>
// //           ))}
// //         </div>
// //       )}
// //     </div>
// //   );
// // }
// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// import { Star, ChevronDown, User, MessageSquare, Film } from "lucide-react";


// function OtherReviews({ movieId }) {
//   const [reviews, setReviews] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     axios
//       .get(`http://localhost:5050/api/movies/${movieId}/reviews`)
//       .then((r) => setReviews(r.data?.reviews || []))
//       .catch(console.log)
//       .finally(() => setLoading(false));
//   }, [movieId]);

//   if (loading)
//     return (
//       <p className="text-xs text-gray-600 py-4 px-5 animate-pulse">
//         Loading reviews…
//       </p>
//     );

//   if (!reviews.length)
//     return (
//       <p className="text-xs text-gray-600 py-4 px-5">No other reviews yet.</p>
//     );

//   return (
//     <div className="divide-y divide-white/5">
//       {reviews.map((r) => (
//         <div key={r._id} className="px-5 py-4 flex gap-4">
//           {/* avatar */}
//           <div className="w-8 h-8 rounded-full bg-yellow-500/20 border border-yellow-500/30 flex items-center justify-center flex-shrink-0 mt-0.5">
//             <span className="text-yellow-400 text-xs font-bold uppercase">
//               {r.user?.username?.[0] ?? "?"}
//             </span>
//           </div>

//           <div className="flex-1 min-w-0">
//             <div className="flex items-center gap-2 mb-1 flex-wrap">
//               <span className="text-white/80 text-xs font-semibold">
//                 {r.user?.username ?? "Anonymous"}
//               </span>
//               {/* dot strip */}
//               <div className="flex items-center gap-0.5">
//                 {[...Array(10)].map((_, i) => (
//                   <div
//                     key={i}
//                     className={`w-1.5 h-1.5 rounded-full ${
//                       i < r.rating ? "bg-yellow-400" : "bg-white/10"
//                     }`}
//                   />
//                 ))}
//                 <span className="text-yellow-400 text-xs font-bold ml-1.5">
//                   {r.rating}
//                 </span>
//               </div>
//               <span className="text-gray-600 text-xs ml-auto">
//                 {new Date(r.createdAt).toLocaleDateString("en-US", {
//                   month: "short",
//                   day: "numeric",
//                   year: "numeric",
//                 })}
//               </span>
//             </div>
//             {r.text && (
//               <p className="text-gray-400 text-xs leading-relaxed line-clamp-3">
//                 {r.text}
//               </p>
//             )}
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// }


// function ReviewCard({ review, index }) {
//   const [open, setOpen] = useState(false);
//   const navigate = useNavigate();
//   const m = review.movie;
//   const pct = (review.rating / 10) * 100;

//   return (
//     <div
//       className="group relative overflow-hidden rounded-2xl border border-white/[0.07] bg-gradient-to-br from-[#111] to-[#0a0a0a] transition-all duration-300 hover:border-yellow-500/25"
//       style={{
//         animation: `fadeUp 0.4s ease both`,
//         animationDelay: `${index * 60}ms`,
//       }}
//     >
//       {/* header row */}
//       <div className="flex gap-0 relative">
//         {/* accent stripe */}
//         <div
//           className="w-1 flex-shrink-0 rounded-l-2xl"
//           style={{
//             background: "linear-gradient(to bottom, #eab308, #78350f)",
//             opacity: 0.7,
//           }}
//         />

//         {/* poster */}
//         <div
//           className="relative flex-shrink-0 cursor-pointer overflow-hidden"
//           style={{ width: 88 }}
//           onClick={() => navigate(`/movie/${m._id}`)}
//         >
//           <img
//             src={m.posterUrl}
//             alt={m.title}
//             className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
//             style={{ height: 132 }}
//           />
//           <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#111]/60" />
//         </div>

//         {/* main info */}
//         <div className="flex-1 p-5 flex flex-col justify-between min-w-0">
//           <div>
//             <button
//               onClick={() => navigate(`/movie/${m._id}`)}
//               className="text-left group/title"
//             >
//               <h2 className="font-bold text-white text-base leading-tight group-hover/title:text-yellow-400 transition-colors">
//                 {m.title}
//               </h2>
//             </button>
//             <p className="text-gray-500 text-xs mt-0.5">{m.releaseYear}</p>
//             <div className="flex gap-1.5 flex-wrap mt-2">
//               {m.genres?.slice(0, 3).map((g) => (
//                 <span
//                   key={g}
//                   className="text-[10px] px-2 py-0.5 rounded-full border border-white/10 text-gray-400"
//                 >
//                   {g}
//                 </span>
//               ))}
//             </div>
//           </div>

//           {/* user rating */}
//           <div className="mt-3">
//             <div className="flex items-center gap-2 mb-1.5">
//               <span className="text-yellow-400 font-black text-2xl leading-none">
//                 {review.rating}
//               </span>
//               <span className="text-gray-600 text-xs self-end mb-0.5">/10</span>
//               <div className="flex items-center gap-0.5 ml-1">
//                 {[...Array(10)].map((_, i) => (
//                   <Star
//                     key={i}
//                     size={9}
//                     className={
//                       i < review.rating
//                         ? "text-yellow-400 fill-yellow-400"
//                         : "text-gray-700 fill-gray-700"
//                     }
//                   />
//                 ))}
//               </div>
//             </div>
//             <div className="h-0.5 bg-white/5 rounded-full overflow-hidden w-40">
//               <div
//                 className="h-full bg-gradient-to-r from-yellow-600 to-yellow-300 rounded-full transition-all duration-700"
//                 style={{ width: `${pct}%` }}
//               />
//             </div>
//           </div>
//         </div>

//         {/* date + global rating */}
//         <div className="p-5 flex flex-col items-end justify-between flex-shrink-0">
//           <span className="text-gray-600 text-[11px]">
//             {new Date(review.createdAt).toLocaleDateString("en-US", {
//               month: "short",
//               day: "numeric",
//               year: "numeric",
//             })}
//           </span>
//           <div className="text-right">
//             <p className="text-gray-600 text-[10px] uppercase tracking-widest mb-0.5">
//               Global
//             </p>
//             <p className="text-white/50 text-sm font-semibold">
//               ⭐ {m.averageRating?.toFixed(1)}
//               <span className="text-gray-700 font-normal text-xs">
//                 {" "}({m.ratingCount})
//               </span>
//             </p>
//           </div>
//         </div>
//       </div>

//       {/* review text quote */}
//       {review.text && (
//         <div className="px-5 pb-4 ml-1">
//           <p className="text-gray-400 text-sm leading-relaxed border-l-2 border-yellow-500/25 pl-3 italic">
//             "{review.text}"
//           </p>
//         </div>
//       )}

//       {/* expand toggle */}
//       <button
//         onClick={() => setOpen((v) => !v)}
//         className="w-full flex items-center justify-between px-5 py-3 border-t border-white/[0.06] text-xs text-gray-500 hover:text-yellow-400 hover:bg-white/[0.02] transition-all"
//       >
//         <span className="flex items-center gap-1.5">
//           <MessageSquare size={12} />
//           Community reviews for this movie
//         </span>
//         <ChevronDown
//           size={14}
//           className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`}
//         />
//       </button>

//       {/* collapsible community reviews */}
//       <div
//         className={`overflow-hidden transition-all duration-500 ${
//           open ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"
//         }`}
//         style={{ background: "rgba(255,255,255,0.02)" }}
//       >
//         {open && <OtherReviews movieId={m._id} />}
//       </div>
//     </div>
//   );
// }

// // ── page ───────────────────────────────────────────────────────────────────────
// export default function Reviews() {
//   const [reviews, setReviews] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const token = localStorage.getItem("jwtToken");

//   useEffect(() => {
//     axios
//       .get("http://localhost:5050/api/movies/me/reviews", {
//         headers: { Authorization: `Bearer ${token}` },
//       })
//       .then((r) => setReviews(r.data))
//       .catch(console.log)
//       .finally(() => setLoading(false));
//   }, []);

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-black flex items-center justify-center">
//         <div className="flex flex-col items-center gap-3">
//           <div className="w-8 h-8 rounded-full border-2 border-yellow-500 border-t-transparent animate-spin" />
//           <p className="text-gray-500 text-sm">Loading your reviews…</p>
//         </div>
//       </div>
//     );
//   }

//   const avgRating =
//     reviews.length
//       ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1)
//       : null;

//   return (
//     <>
//       <style>{`
//         @keyframes fadeUp {
//           from { opacity: 0; transform: translateY(16px); }
//           to   { opacity: 1; transform: translateY(0); }
//         }
//       `}</style>

//       <div className="min-h-screen bg-black text-white">
//         {/* header */}
//         <div className="relative px-8 pt-12 pb-10 border-b border-white/[0.06] overflow-hidden">
//           <p
//             className="absolute top-2 right-6 text-[110px] font-black leading-none select-none pointer-events-none"
//             style={{ color: "rgba(255,255,255,0.025)", letterSpacing: "-4px" }}
//           >
//             REVIEWS
//           </p>
//           <div className="relative z-10 max-w-4xl">
//             <div className="flex items-center gap-2 mb-1">
//               <Star size={14} className="text-yellow-400 fill-yellow-400" />
//               <span className="text-yellow-400 text-xs font-semibold uppercase tracking-widest">
//                 My Journal
//               </span>
//             </div>
//             <h1 className="text-5xl font-black tracking-tight">My Reviews</h1>
//             {reviews.length > 0 && (
//               <div className="flex items-center gap-6 mt-3">
//                 <div>
//                   <span className="text-3xl font-black text-yellow-400">
//                     {reviews.length}
//                   </span>
//                   <span className="text-gray-500 text-xs ml-1.5 uppercase tracking-wider">
//                     Films
//                   </span>
//                 </div>
//                 <div className="w-px h-6 bg-white/10" />
//                 <div>
//                   <span className="text-3xl font-black text-yellow-400">
//                     {avgRating}
//                   </span>
//                   <span className="text-gray-500 text-xs ml-1.5 uppercase tracking-wider">
//                     Avg Rating
//                   </span>
//                 </div>
//               </div>
//             )}
//           </div>
//         </div>

//         {/* list */}
//         <div className="px-8 py-10 max-w-4xl">
//           {reviews.length === 0 ? (
//             <div className="flex flex-col items-center justify-center mt-24 gap-4 text-center">
//               <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center">
//                 <Film size={28} className="text-gray-600" />
//               </div>
//               <p className="text-gray-400 text-lg font-semibold">
//                 No reviews yet
//               </p>
//               <p className="text-gray-600 text-sm">
//                 Head to the Movies page and start rating films.
//               </p>
//             </div>
//           ) : (
//             <div className="flex flex-col gap-4">
//               {reviews.map((r, i) => (
//                 <ReviewCard key={r._id} review={r} index={i} />
//               ))}
//             </div>
//           )}
//         </div>
//       </div>
//     </>
//   );
// }
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Star, ChevronDown, MessageSquare, Film } from "lucide-react";

// ── community reviews panel (lazy) ────────────────────────────────────────────
function OtherReviews({ movieId }) {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get(`http://localhost:5050/api/movies/${movieId}/reviews`)
      .then((r) => setReviews(r.data?.reviews || []))
      .catch(console.log)
      .finally(() => setLoading(false));
  }, [movieId]);

  if (loading)
    return (
      <p className="text-xs text-gray-600 py-4 px-6 animate-pulse">
        Loading reviews…
      </p>
    );

  if (!reviews.length)
    return (
      <p className="text-xs text-gray-600 py-4 px-6">No other reviews yet.</p>
    );

  return (
    <div className="divide-y divide-white/5">
      {reviews.map((r) => (
        <div key={r._id} className="px-6 py-4 flex gap-4">
          <div className="w-8 h-8 rounded-full bg-yellow-500/20 border border-yellow-500/30 flex items-center justify-center flex-shrink-0 mt-0.5">
            <span className="text-yellow-400 text-xs font-bold uppercase">
              {r.user?.username?.[0] ?? "?"}
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 mb-1 flex-wrap">
              <span className="text-white/80 text-xs font-semibold">
                {r.user?.username ?? "Anonymous"}
              </span>
              <div className="flex items-center gap-0.5">
                {[...Array(10)].map((_, i) => (
                  <div
                    key={i}
                    className={`w-1.5 h-1.5 rounded-full ${
                      i < r.rating ? "bg-yellow-400" : "bg-white/10"
                    }`}
                  />
                ))}
                <span className="text-yellow-400 text-xs font-bold ml-1.5">
                  {r.rating}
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
              <p className="text-gray-400 text-xs leading-relaxed line-clamp-3">
                {r.text}
              </p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

// ── single review card ─────────────────────────────────────────────────────────
function ReviewCard({ review, index }) {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const m = review.movie;
  const pct = (review.rating / 10) * 100;

  return (
    <div
      className="group relative overflow-hidden rounded-2xl border border-white/[0.07] bg-gradient-to-br from-[#111] to-[#0a0a0a] transition-all duration-300 hover:border-yellow-500/25"
      style={{ animation: `fadeUp 0.4s ease both`, animationDelay: `${index * 60}ms` }}
    >
      {/* card header */}
      <div className="flex">
        {/* accent stripe */}
        <div
          className="w-1 flex-shrink-0 rounded-l-2xl"
          style={{ background: "linear-gradient(to bottom, #eab308, #78350f)", opacity: 0.7 }}
        />

        {/* poster */}
        <div
          className="relative flex-shrink-0 cursor-pointer overflow-hidden"
          style={{ width: 100 }}
          onClick={() => navigate(`/movie/${m._id}`)}
        >
          <img
            src={m.posterUrl}
            alt={m.title}
            className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
            style={{ height: 148 }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#111]/60" />
        </div>

        {/* main info */}
        <div className="flex-1 px-6 py-5 flex flex-col justify-between min-w-0">
          <div>
            <button
              onClick={() => navigate(`/movie/${m._id}`)}
              className="text-left group/title"
            >
              <h2 className="font-bold text-white text-lg leading-tight group-hover/title:text-yellow-400 transition-colors">
                {m.title}
              </h2>
            </button>
            <p className="text-gray-500 text-xs mt-0.5">{m.releaseYear}</p>
            <div className="flex gap-2 flex-wrap mt-2">
              {m.genres?.slice(0, 3).map((g) => (
                <span
                  key={g}
                  className="text-[10px] px-2 py-0.5 rounded-full border border-white/10 text-gray-400"
                >
                  {g}
                </span>
              ))}
            </div>
          </div>

          {/* user rating */}
          <div className="mt-4">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-yellow-400 font-black text-3xl leading-none">
                {review.rating}
              </span>
              <span className="text-gray-600 text-sm self-end mb-0.5">/10</span>
              <div className="flex items-center gap-0.5 ml-1">
                {[...Array(10)].map((_, i) => (
                  <Star
                    key={i}
                    size={10}
                    className={i < review.rating ? "text-yellow-400 fill-yellow-400" : "text-gray-700 fill-gray-700"}
                  />
                ))}
              </div>
            </div>
            <div className="h-0.5 bg-white/5 rounded-full overflow-hidden w-48">
              <div
                className="h-full bg-gradient-to-r from-yellow-600 to-yellow-300 rounded-full transition-all duration-700"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
        </div>

        {/* date + global rating */}
        <div className="px-6 py-5 flex flex-col items-end justify-between flex-shrink-0">
          <span className="text-gray-600 text-xs">
            {new Date(review.createdAt).toLocaleDateString("en-US", {
              month: "short", day: "numeric", year: "numeric",
            })}
          </span>
          <div className="text-right">
            <p className="text-gray-600 text-[10px] uppercase tracking-widest mb-0.5">Global</p>
            <p className="text-white/50 text-sm font-semibold">
              ⭐ {m.averageRating?.toFixed(1)}
              <span className="text-gray-700 font-normal text-xs"> ({m.ratingCount})</span>
            </p>
          </div>
        </div>
      </div>

      {/* review text */}
      {review.text && (
        <div className="px-6 pb-4 ml-1">
          <p className="text-gray-400 text-sm leading-relaxed border-l-2 border-yellow-500/25 pl-3 italic">
            "{review.text}"
          </p>
        </div>
      )}

      {/* expand toggle */}
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between px-6 py-3 border-t border-white/[0.06] text-xs text-gray-500 hover:text-yellow-400 hover:bg-white/[0.02] transition-all"
      >
        <span className="flex items-center gap-1.5">
          <MessageSquare size={12} />
          Community reviews for this movie
        </span>
        <ChevronDown
          size={14}
          className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {/* collapsible panel */}
      <div
        className={`overflow-hidden transition-all duration-500 ${
          open ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"
        }`}
        style={{ background: "rgba(255,255,255,0.02)" }}
      >
        {open && <OtherReviews movieId={m._id} />}
      </div>
    </div>
  );
}

// ── page ───────────────────────────────────────────────────────────────────────
export default function Reviews() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem("jwtToken");

  useEffect(() => {
    axios
      .get("http://localhost:5050/api/movies/me/reviews", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((r) => setReviews(r.data))
      .catch(console.log)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 rounded-full border-2 border-yellow-500 border-t-transparent animate-spin" />
          <p className="text-gray-500 text-sm">Loading your reviews…</p>
        </div>
      </div>
    );
  }

  const avgRating =
    reviews.length
      ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1)
      : null;

  return (
    <>
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <div className="min-h-screen bg-black text-white">
        {/* ── header ── */}
        <div className="relative px-8 pt-12 pb-10 border-b border-white/[0.06] overflow-hidden">
          <p
            className="absolute top-2 right-8 text-[110px] font-black leading-none select-none pointer-events-none"
            style={{ color: "rgba(255,255,255,0.025)", letterSpacing: "-4px" }}
          >
            REVIEWS
          </p>
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-1">
              <Star size={14} className="text-yellow-400 fill-yellow-400" />
              <span className="text-yellow-400 text-xs font-semibold uppercase tracking-widest">
                My Journal
              </span>
            </div>
            <h1 className="text-5xl font-black tracking-tight">My Reviews</h1>
            {reviews.length > 0 && (
              <div className="flex items-center gap-6 mt-3">
                <div>
                  <span className="text-3xl font-black text-yellow-400">{reviews.length}</span>
                  <span className="text-gray-500 text-xs ml-1.5 uppercase tracking-wider">Films</span>
                </div>
                <div className="w-px h-6 bg-white/10" />
                <div>
                  <span className="text-3xl font-black text-yellow-400">{avgRating}</span>
                  <span className="text-gray-500 text-xs ml-1.5 uppercase tracking-wider">Avg Rating</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* ── cards ── */}
        <div className="px-8 py-10">
          {reviews.length === 0 ? (
            <div className="flex flex-col items-center justify-center mt-24 gap-4 text-center">
              <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center">
                <Film size={28} className="text-gray-600" />
              </div>
              <p className="text-gray-400 text-lg font-semibold">No reviews yet</p>
              <p className="text-gray-600 text-sm">Head to the Movies page and start rating films.</p>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {reviews.map((r, i) => (
                <ReviewCard key={r._id} review={r} index={i} />
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}