// // import { useEffect, useState } from "react";
// // import { useNavigate } from "react-router-dom";
// // import axios from "axios";
// // import { User, Mail, Calendar } from "lucide-react";

// // export default function Profile() {
// //   const [user, setUser] = useState(null);
// //   const [loading, setLoading] = useState(true);
// //   const navigate = useNavigate();
// //   const token = localStorage.getItem("jwtToken");

// //   useEffect(() => {
// //     async function fetchUser() {
// //       try {
// //         const res = await axios.get("http://localhost:5050/api/auth/me", {
// //           headers: { Authorization: `Bearer ${token}` },
// //         });
// //         setUser(res.data);
// //       } catch (err) {
// //         console.log(err);
// //         // Token invalid or expired — send to login
// //         navigate("/login");
// //       } finally {
// //         setLoading(false);
// //       }
// //     }
// //     fetchUser();
// //   }, []);

// //   if (loading) {
// //     return (
// //       <div className="min-h-screen bg-black flex items-center justify-center">
// //         <p className="text-gray-400">Loading profile...</p>
// //       </div>
// //     );
// //   }

// //   if (!user) return null;

// //   return (
// //     <div className="min-h-screen bg-black text-white px-8 pt-10 pb-20">
// //       <h1 className="text-4xl font-bold mb-2">Profile</h1>
// //       <p className="text-gray-400 mb-10">Your account details</p>

// //       <div className="bg-[#0f0f0f] border border-white/10 rounded-2xl p-8 max-w-xl shadow-xl">
// //         {/* Avatar placeholder */}
// //         <div className="w-20 h-20 rounded-full bg-yellow-500 flex items-center justify-center mb-6">
// //           <span className="text-black font-bold text-3xl uppercase">
// //             {user.username?.[0]}
// //           </span>
// //         </div>

// //         <div className="flex flex-col gap-5">
// //           <div className="flex items-center gap-4">
// //             <div className="bg-white/10 p-2 rounded-lg">
// //               <User size={20} className="text-yellow-400" />
// //             </div>
// //             <div>
// //               <p className="text-xs text-gray-500 uppercase tracking-wide">Username</p>
// //               <p className="text-white font-semibold">{user.username}</p>
// //             </div>
// //           </div>

// //           <div className="flex items-center gap-4">
// //             <div className="bg-white/10 p-2 rounded-lg">
// //               <Mail size={20} className="text-yellow-400" />
// //             </div>
// //             <div>
// //               <p className="text-xs text-gray-500 uppercase tracking-wide">Email</p>
// //               <p className="text-white font-semibold">{user.email}</p>
// //             </div>
// //           </div>

// //           <div className="flex items-center gap-4">
// //             <div className="bg-white/10 p-2 rounded-lg">
// //               <Calendar size={20} className="text-yellow-400" />
// //             </div>
// //             <div>
// //               <p className="text-xs text-gray-500 uppercase tracking-wide">Member Since</p>
// //               <p className="text-white font-semibold">
// //                 {new Date(user.createdAt).toLocaleDateString("en-US", {
// //                   year: "numeric",
// //                   month: "long",
// //                   day: "numeric",
// //                 })}
// //               </p>
// //             </div>
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }
// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// import { User, Mail, Calendar, Star, Film, BarChart2, LogOut } from "lucide-react";

// export default function Profile() {
//   const [user, setUser] = useState(null);
//   const [reviews, setReviews] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const navigate = useNavigate();
//   const token = localStorage.getItem("jwtToken");

//   useEffect(() => {
//     if (!token) { navigate("/login"); return; }
//     Promise.all([
//       axios.get("http://localhost:5050/api/auth/me", {
//         headers: { Authorization: `Bearer ${token}` },
//       }),
//       axios.get("http://localhost:5050/api/movies/me/reviews", {
//         headers: { Authorization: `Bearer ${token}` },
//       }),
//     ])
//       .then(([uRes, rRes]) => {
//         setUser(uRes.data);
//         setReviews(rRes.data || []);
//       })
//       .catch(() => navigate("/login"))
//       .finally(() => setLoading(false));
//   }, []);

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-black flex items-center justify-center">
//         <div className="flex flex-col items-center gap-3">
//           <div className="w-8 h-8 rounded-full border-2 border-yellow-500 border-t-transparent animate-spin" />
//           <p className="text-gray-500 text-sm">Loading profile…</p>
//         </div>
//       </div>
//     );
//   }

//   if (!user) return null;

//   // compute stats from reviews
//   const avgRating =
//     reviews.length
//       ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1)
//       : "—";

//   const genreCounts = {};
//   reviews.forEach((r) =>
//     r.movie?.genres?.forEach((g) => {
//       genreCounts[g] = (genreCounts[g] || 0) + 1;
//     })
//   );
//   const topGenres = Object.entries(genreCounts)
//     .sort((a, b) => b[1] - a[1])
//     .slice(0, 3)
//     .map(([g]) => g);

//   const highestRated = reviews.reduce(
//     (best, r) => (!best || r.rating > best.rating ? r : best),
//     null
//   );

//   const stats = [
//     { label: "Films Reviewed", value: reviews.length, icon: Film },
//     { label: "Avg Rating", value: avgRating, icon: Star },
//     { label: "Top Genre", value: topGenres[0] ?? "—", icon: BarChart2 },
//   ];

//   const memberDays = Math.floor(
//     (Date.now() - new Date(user.createdAt)) / (1000 * 60 * 60 * 24)
//   );

//   return (
//     <>
//       <style>{`
//         @keyframes fadeUp {
//           from { opacity: 0; transform: translateY(20px); }
//           to   { opacity: 1; transform: translateY(0); }
//         }
//         .fade-up { animation: fadeUp 0.5s ease both; }
//       `}</style>

//       <div className="min-h-screen bg-black text-white">
//         {/* ── hero band ── */}
//         <div className="relative overflow-hidden border-b border-white/[0.06]">
//           {/* decorative blobs */}
//           <div
//             className="absolute -top-20 -left-20 w-72 h-72 rounded-full pointer-events-none"
//             style={{
//               background:
//                 "radial-gradient(circle, rgba(234,179,8,0.08) 0%, transparent 70%)",
//             }}
//           />
//           <div
//             className="absolute top-4 right-0 w-96 h-48 pointer-events-none"
//             style={{
//               background:
//                 "radial-gradient(ellipse, rgba(234,179,8,0.04) 0%, transparent 70%)",
//             }}
//           />

//           <div className="relative px-8 pt-12 pb-10 max-w-4xl fade-up">
//             {/* avatar + name */}
//             <div className="flex items-end gap-6">
//               <div className="relative">
//                 <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center shadow-xl">
//                   <span className="text-black font-black text-4xl uppercase">
//                     {user.username?.[0]}
//                   </span>
//                 </div>
//                 {/* online dot */}
//                 <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-green-400 border-2 border-black" />
//               </div>

//               <div className="pb-1">
//                 <h1 className="text-4xl font-black tracking-tight">
//                   {user.username}
//                 </h1>
//                 <p className="text-gray-500 text-sm mt-0.5">
//                   Member for{" "}
//                   <span className="text-yellow-400 font-semibold">
//                     {memberDays}
//                   </span>{" "}
//                   days
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* ── body ── */}
//         <div className="px-8 py-10 max-w-4xl space-y-8">

//           {/* stats row */}
//           <div
//             className="grid grid-cols-3 gap-4 fade-up"
//             style={{ animationDelay: "0.1s" }}
//           >
//             {stats.map(({ label, value, icon: Icon }) => (
//               <div
//                 key={label}
//                 className="bg-[#0f0f0f] border border-white/[0.07] rounded-2xl p-5 flex flex-col gap-2 hover:border-yellow-500/20 transition-colors"
//               >
//                 <Icon size={18} className="text-yellow-400/70" />
//                 <p className="text-3xl font-black text-white">{value}</p>
//                 <p className="text-gray-500 text-xs uppercase tracking-wider">
//                   {label}
//                 </p>
//               </div>
//             ))}
//           </div>

//           {/* account details */}
//           <div
//             className="bg-[#0f0f0f] border border-white/[0.07] rounded-2xl overflow-hidden fade-up"
//             style={{ animationDelay: "0.2s" }}
//           >
//             <div className="px-6 py-4 border-b border-white/[0.06]">
//               <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-widest">
//                 Account Details
//               </h2>
//             </div>

//             {[
//               { icon: User, label: "Username", value: user.username },
//               { icon: Mail, label: "Email", value: user.email },
//               {
//                 icon: Calendar,
//                 label: "Joined",
//                 value: new Date(user.createdAt).toLocaleDateString("en-US", {
//                   year: "numeric",
//                   month: "long",
//                   day: "numeric",
//                 }),
//               },
//             ].map(({ icon: Icon, label, value }, i) => (
//               <div
//                 key={label}
//                 className={`flex items-center gap-5 px-6 py-4 ${
//                   i < 2 ? "border-b border-white/[0.04]" : ""
//                 }`}
//               >
//                 <div className="w-9 h-9 rounded-xl bg-yellow-500/10 flex items-center justify-center flex-shrink-0">
//                   <Icon size={16} className="text-yellow-400" />
//                 </div>
//                 <div>
//                   <p className="text-gray-500 text-xs uppercase tracking-wider">
//                     {label}
//                   </p>
//                   <p className="text-white font-semibold text-sm mt-0.5">
//                     {value}
//                   </p>
//                 </div>
//               </div>
//             ))}
//           </div>

//           {/* top genres */}
//           {topGenres.length > 0 && (
//             <div
//               className="bg-[#0f0f0f] border border-white/[0.07] rounded-2xl overflow-hidden fade-up"
//               style={{ animationDelay: "0.3s" }}
//             >
//               <div className="px-6 py-4 border-b border-white/[0.06]">
//                 <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-widest">
//                   Favourite Genres
//                 </h2>
//               </div>
//               <div className="px-6 py-5 flex gap-3 flex-wrap">
//                 {Object.entries(genreCounts)
//                   .sort((a, b) => b[1] - a[1])
//                   .slice(0, 6)
//                   .map(([genre, count], i) => (
//                     <div
//                       key={genre}
//                       className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-xl px-4 py-2"
//                     >
//                       {i === 0 && (
//                         <span className="text-yellow-400 text-xs">★</span>
//                       )}
//                       <span className="text-white text-sm font-medium">
//                         {genre}
//                       </span>
//                       <span className="text-gray-600 text-xs">{count}</span>
//                     </div>
//                   ))}
//               </div>
//             </div>
//           )}

//           {/* highest rated pick */}
//           {highestRated && (
//             <div
//               className="bg-[#0f0f0f] border border-white/[0.07] rounded-2xl overflow-hidden fade-up"
//               style={{ animationDelay: "0.4s" }}
//             >
//               <div className="px-6 py-4 border-b border-white/[0.06]">
//                 <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-widest">
//                   Your Highest Rated
//                 </h2>
//               </div>
//               <div className="p-6 flex gap-4 items-center">
//                 <img
//                   src={highestRated.movie.posterUrl}
//                   alt={highestRated.movie.title}
//                   className="w-14 h-20 object-cover rounded-lg flex-shrink-0"
//                 />
//                 <div>
//                   <p className="text-white font-bold text-lg">
//                     {highestRated.movie.title}
//                   </p>
//                   <p className="text-gray-500 text-xs mt-0.5">
//                     {highestRated.movie.releaseYear}
//                   </p>
//                   <div className="flex items-center gap-1 mt-2">
//                     {[...Array(highestRated.rating)].map((_, i) => (
//                       <Star
//                         key={i}
//                         size={12}
//                         className="text-yellow-400 fill-yellow-400"
//                       />
//                     ))}
//                     <span className="text-yellow-400 text-sm font-bold ml-1">
//                       {highestRated.rating}/10
//                     </span>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           )}

//           {/* logout */}
//           <button
//             onClick={() => {
//               localStorage.removeItem("jwtToken");
//               navigate("/");
//             }}
//             className="flex items-center gap-2 text-gray-600 hover:text-red-400 text-sm transition-colors fade-up"
//             style={{ animationDelay: "0.5s" }}
//           >
//             <LogOut size={15} />
//             Sign out
//           </button>
//         </div>
//       </div>
//     </>
//   );
// }
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { User, Mail, Calendar, Star, Film, BarChart2, LogOut } from "lucide-react";

export default function Profile() {
  const [user, setUser] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const token = localStorage.getItem("jwtToken");

  useEffect(() => {
    if (!token) { navigate("/login"); return; }
    Promise.all([
      axios.get("http://localhost:5050/api/auth/me", {
        headers: { Authorization: `Bearer ${token}` },
      }),
      axios.get("http://localhost:5050/api/movies/me/reviews", {
        headers: { Authorization: `Bearer ${token}` },
      }),
    ])
      .then(([uRes, rRes]) => {
        setUser(uRes.data);
        setReviews(rRes.data || []);
      })
      .catch(() => navigate("/login"))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 rounded-full border-2 border-yellow-500 border-t-transparent animate-spin" />
          <p className="text-gray-500 text-sm">Loading profile…</p>
        </div>
      </div>
    );
  }

  if (!user) return null;

  // stats
  const avgRating =
    reviews.length
      ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1)
      : "—";

  const genreCounts = {};
  reviews.forEach((r) =>
    r.movie?.genres?.forEach((g) => { genreCounts[g] = (genreCounts[g] || 0) + 1; })
  );
  const sortedGenres = Object.entries(genreCounts).sort((a, b) => b[1] - a[1]);
  const topGenre = sortedGenres[0]?.[0] ?? "—";

  const highestRated = reviews.reduce(
    (best, r) => (!best || r.rating > best.rating ? r : best), null
  );

  const memberDays = Math.floor(
    (Date.now() - new Date(user.createdAt)) / (1000 * 60 * 60 * 24)
  );

  const stats = [
    { label: "Films Reviewed", value: reviews.length, icon: Film },
    { label: "Avg Rating",     value: avgRating,       icon: Star },
    { label: "Top Genre",      value: topGenre,        icon: BarChart2 },
  ];

  return (
    <>
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .fade-up { animation: fadeUp 0.5s ease both; }
      `}</style>

      <div className="min-h-screen bg-black text-white">

        {/* ── hero band ── */}
        <div className="relative overflow-hidden border-b border-white/[0.06] px-8 pt-12 pb-10">
          {/* decorative glow */}
          <div
            className="absolute -top-20 -left-20 w-80 h-80 rounded-full pointer-events-none"
            style={{ background: "radial-gradient(circle, rgba(234,179,8,0.07) 0%, transparent 70%)" }}
          />

          <div className="relative fade-up flex items-end gap-6">
            {/* avatar */}
            <div className="relative">
              <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center shadow-xl">
                <span className="text-black font-black text-4xl uppercase">
                  {user.username?.[0]}
                </span>
              </div>
              <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-green-400 border-2 border-black" />
            </div>

            <div className="pb-1">
              <h1 className="text-4xl font-black tracking-tight">{user.username}</h1>
              <p className="text-gray-500 text-sm mt-0.5">
                Member for{" "}
                <span className="text-yellow-400 font-semibold">{memberDays}</span>{" "}
                {memberDays === 1 ? "day" : "days"}
              </p>
            </div>
          </div>
        </div>

        {/* ── body ── */}
        <div className="px-8 py-10 space-y-8">

          {/* stat cards */}
          <div className="grid grid-cols-3 gap-4 fade-up" style={{ animationDelay: "0.1s" }}>
            {stats.map(({ label, value, icon: Icon }) => (
              <div
                key={label}
                className="bg-[#0f0f0f] border border-white/[0.07] rounded-2xl p-6 flex flex-col gap-2 hover:border-yellow-500/20 transition-colors"
              >
                <Icon size={18} className="text-yellow-400/70" />
                <p className="text-3xl font-black text-white">{value}</p>
                <p className="text-gray-500 text-xs uppercase tracking-wider">{label}</p>
              </div>
            ))}
          </div>

          {/* account details + favourites side by side on wide screens */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

            {/* account details */}
            <div
              className="bg-[#0f0f0f] border border-white/[0.07] rounded-2xl overflow-hidden fade-up"
              style={{ animationDelay: "0.2s" }}
            >
              <div className="px-6 py-4 border-b border-white/[0.06]">
                <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-widest">
                  Account Details
                </h2>
              </div>
              {[
                { icon: User,     label: "Username", value: user.username },
                { icon: Mail,     label: "Email",    value: user.email },
                {
                  icon: Calendar, label: "Joined",
                  value: new Date(user.createdAt).toLocaleDateString("en-US", {
                    year: "numeric", month: "long", day: "numeric",
                  }),
                },
              ].map(({ icon: Icon, label, value }, i, arr) => (
                <div
                  key={label}
                  className={`flex items-center gap-5 px-6 py-4 ${
                    i < arr.length - 1 ? "border-b border-white/[0.04]" : ""
                  }`}
                >
                  <div className="w-9 h-9 rounded-xl bg-yellow-500/10 flex items-center justify-center flex-shrink-0">
                    <Icon size={16} className="text-yellow-400" />
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs uppercase tracking-wider">{label}</p>
                    <p className="text-white font-semibold text-sm mt-0.5">{value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-6">
              {/* favourite genres */}
              {sortedGenres.length > 0 && (
                <div
                  className="bg-[#0f0f0f] border border-white/[0.07] rounded-2xl overflow-hidden fade-up"
                  style={{ animationDelay: "0.3s" }}
                >
                  <div className="px-6 py-4 border-b border-white/[0.06]">
                    <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-widest">
                      Favourite Genres
                    </h2>
                  </div>
                  <div className="px-6 py-5 flex gap-3 flex-wrap">
                    {sortedGenres.slice(0, 6).map(([genre, count], i) => (
                      <div
                        key={genre}
                        className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-xl px-4 py-2"
                      >
                        {i === 0 && <span className="text-yellow-400 text-xs">★</span>}
                        <span className="text-white text-sm font-medium">{genre}</span>
                        <span className="text-gray-600 text-xs">{count}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* highest rated */}
              {highestRated && (
                <div
                  className="bg-[#0f0f0f] border border-white/[0.07] rounded-2xl overflow-hidden fade-up"
                  style={{ animationDelay: "0.4s" }}
                >
                  <div className="px-6 py-4 border-b border-white/[0.06]">
                    <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-widest">
                      Your Highest Rated
                    </h2>
                  </div>
                  <div className="p-6 flex gap-4 items-center">
                    <img
                      src={highestRated.movie.posterUrl}
                      alt={highestRated.movie.title}
                      className="w-14 h-20 object-cover rounded-lg flex-shrink-0"
                    />
                    <div>
                      <p className="text-white font-bold text-lg leading-tight">
                        {highestRated.movie.title}
                      </p>
                      <p className="text-gray-500 text-xs mt-0.5">
                        {highestRated.movie.releaseYear}
                      </p>
                      <div className="flex items-center gap-1 mt-2">
                        {[...Array(highestRated.rating)].map((_, i) => (
                          <Star key={i} size={12} className="text-yellow-400 fill-yellow-400" />
                        ))}
                        <span className="text-yellow-400 text-sm font-bold ml-1">
                          {highestRated.rating}/10
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* sign out */}
          <button
            onClick={() => { localStorage.removeItem("jwtToken"); navigate("/"); }}
            className="flex items-center gap-2 text-gray-600 hover:text-red-400 text-sm transition-colors fade-up pb-4"
            style={{ animationDelay: "0.5s" }}
          >
            <LogOut size={15} />
            Sign out
          </button>
        </div>
      </div>
    </>
  );
}