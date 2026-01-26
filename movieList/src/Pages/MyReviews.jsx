import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Star, ArrowRight, Film, Calendar, Quote, MessageSquare } from "lucide-react";

export default function MyReviews() {
  const navigate = useNavigate();
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("jwtToken");

    if (!token) {
      navigate("/login");
      return;
    }

    const fetchReviews = async () => {
      try {
        const res = await axios.get("http://localhost:5050/api/movies/me/reviews", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setReviews(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchReviews();
  }, [navigate]);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center text-white">
        <div className="w-10 h-10 border-4 border-yellow-500/20 border-t-yellow-500 rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050505] text-white pb-20 relative overflow-hidden">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-96 h-96 bg-yellow-500/10 blur-[100px] rounded-full" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/10 blur-[100px] rounded-full" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 py-16">
        <header className="mb-16">
          <button 
            onClick={() => navigate("/movies")} 
            className="flex items-center gap-2 text-yellow-500 mb-4 hover:text-yellow-400"
          >
            <ArrowRight className="rotate-180 w-4 h-4" />
            <span className="text-sm font-bold uppercase tracking-widest">Back to Gallery</span>
          </button>
          
          <div className="flex justify-between items-end border-b border-white/10 pb-6">
            <div>
              <h1 className="text-5xl font-black italic tracking-tight mb-2">
                MY <span className="text-yellow-500">REVIEWS</span>
              </h1>
              <p className="text-gray-400">Your personal archive of cinematic opinions.</p>
            </div>
            <MessageSquare className="text-yellow-500 w-10 h-10 opacity-50 hidden md:block" />
          </div>
        </header>

        <div className="space-y-6">
          {reviews.length === 0 ? (
            <div className="text-center py-20 border border-dashed border-white/10 rounded-3xl">
              <Film className="w-12 h-12 text-gray-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold">No reviews yet</h3>
              <p className="text-gray-500">Go watch a movie and share your thoughts!</p>
            </div>
          ) : (
            reviews.map((review) => (
              <div 
                key={review._id}
                className="bg-white/5 border border-white/10 p-5 rounded-3xl flex flex-col md:flex-row gap-6 hover:border-yellow-500/50 transition-colors"
              >
                <div 
                  className="w-full md:w-40 shrink-0 cursor-pointer"
                  onClick={() => navigate(`/movie/${review.movie._id}`)}
                >
                  <img
                    src={review.movie.posterUrl}
                    alt={review.movie.title}
                    className="w-full h-60 object-cover rounded-xl shadow-lg"
                  />
                </div>

                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="text-2xl font-bold italic hover:text-yellow-500 cursor-pointer" onClick={() => navigate(`/movie/${review.movie._id}`)}>
                          {review.movie.title}
                        </h3>
                        <p className="text-xs text-gray-500 font-bold uppercase tracking-widest mt-1">
                          {review.movie.genres?.join(" • ")}
                        </p>
                      </div>
                      
                      <div className="flex items-center gap-2 bg-yellow-500 text-black px-3 py-1 rounded-lg font-bold">
                        <Star className="w-4 h-4 fill-black" />
                        <span>{review.rating}</span>
                      </div>
                    </div>

                    <div className="relative mt-4 pl-6 border-l-2 border-yellow-500/30">
                      <Quote className="absolute -top-2 -left-2 w-6 h-6 text-gray-600 rotate-180" />
                      <p className="text-gray-300 italic leading-relaxed">
                        "{review.text}"
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-6 pt-4 border-t border-white/5 text-sm text-gray-500">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span>{formatDate(review.createdAt)}</span>
                    </div>
                    
                    <button 
                      onClick={() => navigate(`/movie/${review.movie._id}`)}
                      className="text-yellow-500 font-bold hover:underline flex items-center gap-1"
                    >
                      View Movie <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}