import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { motion } from "framer-motion";
import { Trophy, Star, ArrowRight, Film, Calendar, ChevronRight } from "lucide-react";

export default function TopRated() {
  const navigate = useNavigate();
  const [rankedMovies, setRankedMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("jwtToken");
    if (!token) {
      navigate("/login");
      return;
    }
    fetchTopRated(token);
  }, []);

  async function fetchTopRated(token) {
    try {
      const res = await axios.get("http://localhost:5050/api/movies/my-top-rated", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setRankedMovies(res.data);
    } catch (err) {
      console.error("Error fetching top rated:", err);
      if (err.response?.status === 401) {
        localStorage.removeItem("jwtToken");
        navigate("/login");
      }
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-yellow-500/20 border-t-yellow-500 rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-yellow-500/30">
      {/* Cinematic Background Glow */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-yellow-500/5 blur-[120px] rounded-full" />
        <div className="absolute top-[20%] -right-[10%] w-[30%] h-[30%] bg-blue-500/5 blur-[120px] rounded-full" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 py-16">
        {/* Header */}
        <header className="mb-16">
          <motion.div 
            initial={{ opacity: 0, y: -10 }} 
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-2 text-yellow-500/80 font-medium mb-4 cursor-pointer hover:text-yellow-400 transition"
            onClick={() => navigate("/movies")}
          >
            <ArrowRight className="rotate-180 w-4 h-4" />
            <span className="text-sm tracking-widest uppercase">Back to Gallery</span>
          </motion.div>
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h1 className="text-5xl md:text-6xl font-black tracking-tight mb-4 italic">
                THE <span className="text-yellow-500">TOP 10</span>
              </h1>
              <p className="text-gray-400 text-lg max-w-md leading-relaxed">
                Your curated list of cinematic excellence. These are the films that defined your journey.
              </p>
            </div>
            <div className="hidden md:block h-px flex-1 bg-white/10 mx-8 mb-4"></div>
            <Trophy className="text-yellow-500 w-12 h-12 mb-2 opacity-50" strokeWidth={1.5} />
          </div>
        </header>

        {/* List Section */}
        <div className="space-y-6">
          {rankedMovies.length === 0 ? (
            <div className="text-center py-20 border border-dashed border-white/10 rounded-3xl">
              <Film className="w-12 h-12 text-gray-600 mx-auto mb-4" />
              <p className="text-gray-500">Your podium is currently empty.</p>
            </div>
          ) : (
            rankedMovies.map((item, index) => (
              <RankedListItem key={item.m._id} item={item} index={index} />
            ))
          )}
        </div>
      </div>
    </div>
  );
}

function RankedListItem({ item, index }) {
  const { rank, myrating, m: movie } = item;
  const navigate = useNavigate();
  const isTop3 = rank <= 3;

  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onClick={() => navigate(`/movie/${movie._id}`)}
      className="group relative"
    >
      {/* Horizontal Card */}
      <div className={`
        relative flex items-center gap-6 p-4 rounded-2xl transition-all duration-500
        bg-white/[0.02] border border-white/10 backdrop-blur-md
        hover:bg-white/[0.05] hover:border-yellow-500/30 hover:shadow-[0_0_30px_rgba(234,179,8,0.05)]
        cursor-pointer overflow-hidden
      `}>
        
        {/* Background Rank Watermark */}
        <span className="absolute right-10 -bottom-6 text-[10rem] font-serif font-black italic text-white/[0.02] group-hover:text-yellow-500/[0.03] transition-colors pointer-events-none">
          {rank}
        </span>

        {/* Poster with Rank Badge */}
        <div className="relative shrink-0 w-24 md:w-32 shadow-2xl">
          <img
            src={movie.posterUrl}
            alt={movie.title}
            className="rounded-xl aspect-[2/3] object-cover border border-white/10"
          />
          <div className={`
            absolute -top-2 -left-2 w-10 h-10 rounded-lg flex items-center justify-center font-black text-lg shadow-xl
            ${isTop3 ? 'bg-yellow-500 text-black rotate-[-5deg]' : 'bg-gray-800 text-white'}
          `}>
            {rank}
          </div>
        </div>

        {/* Details Area */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 text-gray-500 text-xs font-bold uppercase tracking-widest mb-2">
            <span className="flex items-center gap-1"><Calendar size={12} /> {movie.releaseYear}</span>
            <span>•</span>
            <span className="truncate">{movie.genres?.[0] || 'Drama'}</span>
          </div>

          <h3 className="text-xl md:text-3xl font-bold text-white mb-4 group-hover:text-yellow-500 transition-colors truncate">
            {movie.title}
          </h3>

          <div className="flex items-center gap-6">
            {/* User Rating Badge */}
            <div className="flex flex-col">
              <span className="text-[10px] text-gray-500 font-bold uppercase mb-1">Your Score</span>
              <div className="flex items-center gap-2 bg-yellow-500/10 border border-yellow-500/20 px-3 py-1 rounded-full w-fit">
                <Star size={14} className="text-yellow-500 fill-yellow-500" />
                <span className="text-yellow-500 font-black">{myrating}</span>
              </div>
            </div>

            {/* Average Rating Badge */}
            <div className="flex flex-col opacity-50">
              <span className="text-[10px] text-gray-400 font-bold uppercase mb-1">Community</span>
              <div className="flex items-center gap-2 px-1 py-1">
                <Star size={12} className="text-gray-400" />
                <span className="text-gray-300 font-bold text-sm">{movie.averageRating}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Interaction Icon */}
        <div className="hidden md:flex items-center justify-center w-12 h-12 rounded-full border border-white/5 group-hover:border-yellow-500/50 group-hover:bg-yellow-500/10 transition-all text-gray-600 group-hover:text-yellow-500">
          <ChevronRight />
        </div>
      </div>

      {/* Subtle Glow for Top 1-3 */}
      {isTop3 && (
        <div className="absolute inset-0 bg-yellow-500/2 blur-xl -z-10 rounded-3xl" />
      )}
    </motion.div>
  );
}