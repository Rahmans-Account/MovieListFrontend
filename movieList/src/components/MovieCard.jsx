// components/MovieCard.jsx
import { Star } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function MovieCard({
  id,
  title,
  img,
  year,
  rating,
  runtime,
  genres,
}) {
  console.log("runtime:", runtime, title);

  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/movie/${id}`)}
      className="
        relative cursor-pointer
        rounded-xl 
        bg-[#0f0f0f]
        group
        transition-all duration-500
        flex flex-col
      "
    >
      {/* OUTER BOTTOM GLOW */}
      <div
        className="
          absolute inset-0 
          pointer-events-none
          flex items-end
          -z-10
        "
      >
        <div
          className="
            w-full h-1/2
            opacity-0 group-hover:opacity-100
            transition-all duration-500
            bg-yellow-500/25
            blur-3xl
            scale-100 group-hover:scale-125
          "
        />
      </div>

      {/* POSTER */}
      <div
        className="relative overflow-hidden w-full rounded-xl"
        style={{ aspectRatio: "2 / 3" }}
      >
        <img
          src={img}
          alt={title}
          className="
            w-full h-full object-cover
            transition-all duration-500 
            group-hover:scale-110
            group-hover:brightness-50
          "
        />
        {/* Rating inside poster */}
        {rating && (
          <div
            className="
              absolute top-2 right-2
              text-yellow-400
              flex items-center gap-1
              bg-black/50
              px-2 py-1
              rounded-full
              text-xs font-semibold
            "
          >
            <Star size={12} className="text-yellow-400" /> {rating}
          </div>
        )}
        {/* Year + Runtime */}
        {typeof runtime === "number" && year && (
          <div
            className="
      absolute top-2 left-2 
      text-white text-xs opacity-0 
      group-hover:opacity-100
      transition-all duration-300
      bg-black/40 px-2 py-1 rounded
    "
          >
            {year} • {runtime}m
          </div>
        )}
      </div>

      {/* Title */}
      <div
        className="
          p-3 pb-1 text-sm font-semibold truncate 
          transition-colors duration-300 
          text-white group-hover:text-yellow-400
        "
      >
        {title}
      </div>

      {/* GENRES */}
      {genres && (
        <div className="px-3 pb-3 text-[11px] text-gray-400">
          {genres.join(" • ")}
        </div>
      )}
    </div>
  );
}
