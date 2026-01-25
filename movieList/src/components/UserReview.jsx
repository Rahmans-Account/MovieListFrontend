import React, { useEffect, useState } from "react";
import axios from "axios";
import { Star, Check } from "lucide-react";
import { useParams } from "react-router-dom";

export default function UserReview() {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [review, setReview] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(true);
  const { id } = useParams();

  const token = localStorage.getItem("jwtToken");

  if (!token) {
    console.log("No JWT token found in localStorage");
  }

  //Fetch user's review (if exists)
  useEffect(() => {
    const fetchMyReview = async () => {
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const res = await axios.get(
          `http://localhost:5050/api/movies/${id}/myreview`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );

        if (res.data) {
          setRating(res.data.rating);
          setReview(res.data.text);
          setSubmitted(true);
        }
      } catch (err) {
        console.error("Error fetching user review", err);
      } finally {
        setLoading(false);
      }
    };

    fetchMyReview();
  }, [id, token]);

  // Add / Update Review
  const handleSubmit = async () => {
    if (!token) {
      console.error("No token available for submission");
      alert("You must be logged in to submit a review");
      return;
    }

    if (!rating) {
      alert("Please select a rating");
      return;
    }

    try {
      const response = await axios.post(
        `http://localhost:5050/api/movies/${id}/reviews`,
        {
          rating,
          text: review,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      console.log("Review submitted successfully:", response.data);
      setSubmitted(true);
    } catch (err) {
      console.error("Error submitting review:", err);
      console.error("Token was:", token);
      console.error("Response status:", err.response?.status);
      console.error("Response data:", err.response?.data);
      alert("Failed to submit review. Please check your login and try again.");
    }
  };

  if (loading) return null;

  return (
    <div className="w-full pl-20 pr-4 mt-12 mb-24">
      <div className="bg-[#111] border border-white/10 rounded-xl p-6 w-full max-w-4xl shadow-xl">
        {!submitted && (
          <>
            <h2 className="text-xl font-bold text-white mb-4">Rate & Review</h2>

            <p className="text-sm text-white mb-3">Your Rating</p>

            <div className="flex items-center gap-3 mb-6">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((star) => {
                const active = star <= (hover || rating);
                return (
                  <Star
                    key={star}
                    size={32}
                    className={`cursor-pointer transition ${
                      active
                        ? "text-yellow-400 fill-yellow-400"
                        : "text-gray-600"
                    }`}
                    onMouseEnter={() => setHover(star)}
                    onMouseLeave={() => setHover(0)}
                    onClick={() => setRating(star)}
                  />
                );
              })}
              {rating > 0 && (
                <span className="text-yellow-400 font-semibold text-2xl">
                  {rating}/10
                </span>
              )}
            </div>

            <textarea
              placeholder="Share your thoughts..."
              value={review}
              onChange={(e) => setReview(e.target.value)}
              className="
                w-full h-24 bg-black border border-gray-700
                rounded-lg p-3 text-lg text-white outline-none
                focus:border-yellow-300
              "
            />

            <button
              disabled={!rating}
              onClick={handleSubmit}
              className="
                mt-5 bg-yellow-500 text-black py-2 px-4
                rounded-lg font-semibold hover:bg-yellow-400
                disabled:opacity-50
              "
            >
              Submit
            </button>
          </>
        )}

        {submitted && (
          <>
            <h2 className="text-xl font-bold text-yellow-500 mb-4">
              Your Review
            </h2>

            <div className="flex items-center gap-2 mb-2">
              {[...Array(rating)].map((_, i) => (
                <Star
                  key={i}
                  size={28}
                  className="text-yellow-400 fill-yellow-400"
                />
              ))}
              <span className="text-yellow-400 font-semibold text-lg">
                {rating}/10
              </span>
            </div>

            <p className="text-base text-gray-100 whitespace-pre-line mb-5">
              {review}
            </p>

            <div className="flex items-center gap-2 text-green-500 text-sm font-semibold mb-4">
              <Check size={20} />
              Submitted!
            </div>

            <button
              onClick={() => setSubmitted(false)}
              className="
                border border-gray-600 text-gray-300
                py-2 px-4 rounded-lg hover:bg-[#222]
              "
            >
              Edit
            </button>
          </>
        )}
      </div>
    </div>
  );
}
