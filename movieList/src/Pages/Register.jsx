import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserPlus, X } from "lucide-react";
import axios from "axios";

export default function Register() {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const validate = () => {
    const errs = {};

    if (!form.username) errs.username = "Username is required.";

    if (!form.email) errs.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      errs.email = "Invalid email format.";

    if (!form.password) errs.password = "Password is required.";
    else if (form.password.length < 6)
      errs.password = "Password must be at least 6 characters.";

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
    setServerError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitted(true);
    setServerError("");

    if (validate()) {
      setLoading(true);
      try {
        const response = await axios.post(
          "http://localhost:5050/api/auth/register",
          {
            username: form.username,
            email: form.email,
            password: form.password,
          }
        );

        console.log("Registration successful:", response.data);
        navigate("/movies");
      } catch (err) {
        const errorMessage =
          err.response?.data?.error || "Registration failed. Please try again.";
        setServerError(errorMessage);
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-100 via-white to-blue-100">
      <div className="bg-white/70 p-10 w-[90%] max-w-lg rounded-xl shadow-xl relative">
        <button
          onClick={() => navigate("/")}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
        >
          <X size={22} />
        </button>

        <div className="flex items-center gap-2 mb-6 mt-4">
          <UserPlus className="text-gray-800 w-7 h-7" />
          <h2 className="text-3xl font-bold text-gray-800">Register</h2>
        </div>

        <form onSubmit={handleSubmit} className="w-full space-y-6 mt-4">
          {/* Username */}
          <div>
            <input
              type="text"
              name="username"
              placeholder="Username"
              value={form.username}
              onChange={handleChange}
              className={`w-full border ${
                submitted && errors.username
                  ? "border-red-500"
                  : "border-gray-300"
              } rounded-lg p-4`}
            />
            {submitted && errors.username && (
              <p className="text-red-500 text-sm mt-1">{errors.username}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
              className={`w-full border ${
                submitted && errors.email ? "border-red-500" : "border-gray-300"
              } rounded-lg p-4`}
            />
            {submitted && errors.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email}</p>
            )}
          </div>

          {/* Password */}
          <div>
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              className={`w-full border ${
                submitted && errors.password
                  ? "border-red-500"
                  : "border-gray-300"
              } rounded-lg p-4`}
            />
            {submitted && errors.password && (
              <p className="text-red-500 text-sm mt-1">{errors.password}</p>
            )}
          </div>

          {serverError && (
            <p className="text-red-500 text-sm text-center">{serverError}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-gray-900 text-white rounded-lg hover:bg-gray-800"
          >
            {loading ? "Signing Up..." : "Sign Up"}
          </button>
        </form>

        <p className="text-center text-sm text-gray-600 mt-6">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-600 hover:text-blue-800">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
