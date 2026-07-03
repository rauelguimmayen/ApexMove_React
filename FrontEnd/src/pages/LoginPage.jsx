import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { LogIn, Mail, Lock, Home } from "lucide-react";
import { Notyf } from "notyf";
import AuthLayout from "../components/AuthLayout.jsx";
import { useGlobalStore } from "../context/GlobalContext.jsx";
import api from "../api";

const notyf = new Notyf();

export default function LoginPage() {
  const navigate = useNavigate();
  const { getUserDetails, user } = useGlobalStore();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user.email) {
      navigate("/workouts");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await api.post("/users/login", { email, password });

      notyf.success("Login Successful");

      localStorage.setItem("token", res.data.access);
      await getUserDetails(res.data.access);

      setEmail("");
      setPassword("");

      navigate("/workouts");
    } catch (e) {
      const status = e.response?.status;
      if (status === 400 || status === 401 || status === 404) {
        setError(e.response.data.message);
        notyf.error(e.response.data.message);
      } else {
        notyf.error("Login Failed. Please contact admin.");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthLayout
      icon={LogIn}
      title="Welcome back"
      subtitle="Log in to your account"
      footer={
        <>
          Don't have an account?{" "}
          <Link to="/register" className="font-medium text-brand-violet">
            Create one
          </Link>
        </>
      }
    >
      {/* Home Button */}
      <Link
        to="/"
        className="w-full font-semibold rounded-xl py-2 mb-4 flex items-center justify-center gap-2 bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors"
      >
        <Home size={16} /> Go to Homepage
      </Link>

      <form onSubmit={handleSubmit}>
        {/* Error */}
        {error && (
          <div className="bg-red-50 text-red-700 border border-red-200 py-2 px-3 text-sm rounded-xl mb-3" role="alert">
            {error}
          </div>
        )}

        {/* Email */}
        <div className="mb-3">
          <label htmlFor="email" className="font-semibold text-sm block mb-1">
            Email
          </label>
          <div className="relative">
            <span className="absolute top-1/2 -translate-y-1/2 left-3 text-gray-400 pointer-events-none">
              <Mail size={16} />
            </span>
            <input
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              autoComplete="email"
              autoFocus
              placeholder="you@example.com"
              required
              className="w-full rounded-xl border border-gray-300 pl-9 pr-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand-violet"
            />
          </div>
        </div>

        {/* Password */}
        <div className="mb-4">
          <label htmlFor="password" className="font-semibold text-sm block mb-1">
            Password
          </label>
          <div className="relative">
            <span className="absolute top-1/2 -translate-y-1/2 left-3 text-gray-400 pointer-events-none">
              <Lock size={16} />
            </span>
            <input
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type="password"
              autoComplete="current-password"
              placeholder="••••••••"
              required
              className="w-full rounded-xl border border-gray-300 pl-9 pr-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand-violet"
            />
          </div>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className="w-full font-bold text-white rounded-xl py-2 bg-brand-gradient-btn disabled:opacity-70 flex items-center justify-center gap-2"
        >
          {loading && (
            <span className="inline-block w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
          )}
          {loading ? "Logging in..." : "Log in"}
        </button>
      </form>
    </AuthLayout>
  );
}
