// Navbar.jsx
import { Film, Star, User, Trophy, LogOut } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const isActive = (path) =>
    pathname === path
      ? "bg-[#2a2a2a] text-yellow-500 rounded-xl px-4 py-2"
      : "text-gray-300 hover:text-white px-4 py-2";

  const handleLogout = () => {
    localStorage.removeItem("jwtToken");
    navigate("/login");
  };

  return (
    <nav
      className="
      flex items-center justify-between 
      px-8 py-4
      bg-[#0d0d0d]
      border-b border-[#191919]
      sticky top-0 z-50
      backdrop-blur-md
    "
    >
      {/* --- left: logo --- */}
      <div
        onClick={() => navigate("/movies")}
        className="flex items-center gap-2 cursor-pointer"
      >
        <div className="bg-yellow-500 p-2 rounded-xl">
          <Film className="w-5 h-5 text-black" />
        </div>
        <span className="text-xl font-semibold text-white">CineRate</span>
      </div>

      {/* --- center nav --- */}
      <div className="flex items-center gap-2 text-sm">
        <button
          onClick={() => navigate("/movies")}
          className={`flex items-center gap-2 ${isActive("/movies")}`}
        >
          <Film size={16} /> Movies
        </button>

        <button
          onClick={() => navigate("/reviews")}
          className={`flex items-center gap-2 ${isActive("/reviews")}`}
        >
          <Star size={16} /> My Reviews
        </button>

        <button
          onClick={() => navigate("/my-top-rated")}
          className={`flex items-center gap-2 ${isActive("/my-top-rated")}`}
        >
          <Trophy size={16} /> My Top 10
        </button>

        <button
          onClick={() => navigate("/profile")}
          className={`flex items-center gap-2 ${isActive("/profile")}`}
        >
          <User size={16} /> Profile
        </button>
      </div>

      {/* --- logout --- */}
      <button
        onClick={handleLogout}
        className="flex items-center gap-2 text-gray-300 hover:text-white"
      >
        <LogOut size={18} /> Logout
      </button>
    </nav>
  );
}
