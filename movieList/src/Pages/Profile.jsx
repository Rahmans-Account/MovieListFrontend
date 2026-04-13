import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { User, Mail, Calendar } from "lucide-react";

export default function Profile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const token = localStorage.getItem("jwtToken");

  useEffect(() => {
    async function fetchUser() {
      try {
        const res = await axios.get("http://localhost:5050/api/auth/me", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUser(res.data);
      } catch (err) {
        console.log(err);
        // Token invalid or expired — send to login
        navigate("/login");
      } finally {
        setLoading(false);
      }
    }
    fetchUser();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <p className="text-gray-400">Loading profile...</p>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="min-h-screen bg-black text-white px-8 pt-10 pb-20">
      <h1 className="text-4xl font-bold mb-2">Profile</h1>
      <p className="text-gray-400 mb-10">Your account details</p>

      <div className="bg-[#0f0f0f] border border-white/10 rounded-2xl p-8 max-w-xl shadow-xl">
        {/* Avatar placeholder */}
        <div className="w-20 h-20 rounded-full bg-yellow-500 flex items-center justify-center mb-6">
          <span className="text-black font-bold text-3xl uppercase">
            {user.username?.[0]}
          </span>
        </div>

        <div className="flex flex-col gap-5">
          <div className="flex items-center gap-4">
            <div className="bg-white/10 p-2 rounded-lg">
              <User size={20} className="text-yellow-400" />
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wide">Username</p>
              <p className="text-white font-semibold">{user.username}</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="bg-white/10 p-2 rounded-lg">
              <Mail size={20} className="text-yellow-400" />
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wide">Email</p>
              <p className="text-white font-semibold">{user.email}</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="bg-white/10 p-2 rounded-lg">
              <Calendar size={20} className="text-yellow-400" />
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wide">Member Since</p>
              <p className="text-white font-semibold">
                {new Date(user.createdAt).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}