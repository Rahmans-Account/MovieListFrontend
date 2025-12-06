import { motion } from "framer-motion";
import { Film, Star, UserRound } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white flex flex-col items-center px-4">
      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex flex-col items-center text-center mt-24"
      >
        <div className="bg-yellow-500 p-4 rounded-2xl mb-6">
          <Film className="w-12 h-12 text-black" />
        </div>
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          Welcome to <span className="text-yellow-500">CineRate</span>
        </h1>
        <p className="text-gray-300 max-w-xl mb-8">
          Discover, rate, and review your favorite movies. Build your personal
          collection and share your cinematic journey.
        </p>
        <div className="flex gap-4">
          <button
            onClick={() => navigate("/register")}
            className="bg-yellow-500 text-black px-6 py-6 rounded-xl text-lg font-semibold shadow-xl"
          >
            Get Started →
          </button>
          <button
            onClick={() => navigate("/login")}
            variant="secondary"
            className="bg-gray-800 px-6 py-6 rounded-xl text-lg font-semibold"
          >
            Sign In
          </button>
        </div>
      </motion.div>

      {/* Features */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="grid md:grid-cols-3 gap-6 mt-32 max-w-5xl w-full"
      >
        {[
          {
            title: "Explore Movies",
            desc: "Browse through our extensive collection of films from all genres and eras.",
            icon: <Film className="w-6 h-6" />,
          },
          {
            title: "Rate & Review",
            desc: "Share your thoughts and ratings on the movies you've watched.",
            icon: <Star className="w-6 h-6" />,
          },
          {
            title: "Your Top 10",
            desc: "Curate your personal list of all-time favorite movies.",
            icon: <UserRound className="w-6 h-6" />,
          },
        ].map((item, i) => (
          <div
            key={i}
            className="bg-gray-900/50 p-8 rounded-2xl text-center border border-gray-800 shadow-xl"
          >
            <div className="bg-yellow-500 inline-block p-4 rounded-2xl mb-4">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {item.icon}
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
            <p className="text-gray-400 text-sm">{item.desc}</p>
          </div>
        ))}
      </motion.div>
      {/* Footer */}
      <footer className="mt-24 mb-8 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} CineRate. All rights reserved.
      </footer>
    </div>
  );
}
