// ReviewsPage.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import ReviewCard from "../components/ReviewCard";

const ReviewsPage = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { id } = useParams(); // route: /movies/:id/reviews
  const navigate = useNavigate();
  const movieId = id;

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const { data } = await axios.get(
          `http://localhost:5050/api/movies/${movieId}/reviews`
        );
        setReviews(data.reviews || []);
      } catch (err) {
        console.error(err);
        setError("Could not load reviews");
      } finally {
        setLoading(false);
      }
    };

    if (!movieId) {
      setError("Invalid movie ID");
      setLoading(false);
      return;
    }

    fetchReviews();
  }, [movieId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center text-yellow-400 text-lg">
        Loading reviews…
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center text-red-500">
        {error}
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-black text-white">
      {/* Back button — matches Movie page */}

      {/* ===== CONTENT ALIGNED WITH MOVIE PAGE ===== */}
      <div className="relative z-10 w-full pl-20 pr-4 pt-1">
        {/* Title */}
        <h1 className="text-3xl font-bold text-yellow-400 mb-10">
          User Reviews
        </h1>

        {reviews.length === 0 ? (
          <p className="text-gray-400">
            No reviews yet. Be the first to leave one.
          </p>
        ) : (
          <div className="w-full max-w-4xl space-y-6">
            {reviews.map((review) => (
              <ReviewCard key={review._id} review={review} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ReviewsPage;
