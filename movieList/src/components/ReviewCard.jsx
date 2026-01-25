// ReviewCard.jsx
import React from "react";

const ReviewCard = ({ review }) => {
  return (
    <div className="bg-black border border-yellow-600/40 rounded-xl p-5 shadow-lg hover:shadow-yellow-700/20 transition">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-yellow-400 font-semibold text-lg">
          {review.user?.username || "Anonymous"}
        </h3>

        <div className="flex items-center gap-1 text-yellow-300 font-bold">
          <span>{review.rating}</span>
          <span className="text-sm text-yellow-500">/10</span>
        </div>
      </div>

      {/* Review text */}
      <p className="text-gray-300 text-sm leading-relaxed mb-4">
        {review.comment || review.text || "No comment provided."}
      </p>

      {/* Footer */}
      <div className="text-right text-xs text-gray-500">
        {new Date(review.createdAt).toLocaleDateString()}
      </div>
    </div>
  );
};

export default ReviewCard;
