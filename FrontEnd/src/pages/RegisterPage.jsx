import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Home } from "lucide-react";
import { Notyf } from "notyf";
import { useGlobalStore } from "../context/GlobalContext.jsx";
import api from "../api";

const notyf = new Notyf();

export default function RegisterPage() {
  const navigate = useNavigate();
  const { user } = useGlobalStore();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user.email) {
      navigate("/");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const response = await api.post("/users/register", { email, password });

      if (response.status === 201) {
        notyf.success(response.data.message);
        setEmail("");
        setPassword("");
        navigate("/login");
      } else {
        notyf.error("Registration Failed. Please contact admin.");
      }
    } catch (e) {
      const status = e.response?.status;
      if (status === 400 || status === 401 || status === 404 || status === 409) {
        setError(e.response.data.message);
        notyf.error(e.response.data.message);
      } else {
        console.error(e);
        notyf.error("Registration Failed. Please contact admin.");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-brand-gradient">
      <div className="w-full max-w-[440px]">
        {/* Logo */}
        <div className="text-center mb-4">
          <div className="w-16 h-16 mx-auto mb-3 rounded-xl flex items-center justify-center bg-white/20 backdrop-blur-md">
            <img src="./images/apexmovelogo.png"/>
          </div>
          <h1 className="font-black text-white text-5xl mb-1">ApexMove</h1>
          <p className="text-white/70 mb-0">Start your fitness journey today</p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-[1.5rem] shadow-lg">
          <div className="p-4 sm:p-6">
            <h2 className="font-black text-2xl text-gray-900 mb-1">Create account</h2>
            <p className="text-gray-500 text-sm mb-4">Just email and password. That's it!</p>

            {/* Error */}
            {error && (
              <div className="bg-red-50 text-red-700 border border-red-200 py-2 px-3 text-sm rounded-xl mb-3" role="alert">
                {error}
              </div>
            )}

            {/* Home Button */}
            <Link
              to="/"
              className="w-full font-semibold rounded-xl py-2 mb-4 flex items-center justify-center gap-2 bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors"
            >
              <Home size={16} /> Go to Homepage
            </Link>

            <form onSubmit={handleSubmit}>
              {/* Email */}
              <div className="mb-3">
                <label htmlFor="email" className="font-semibold text-sm text-gray-900 block mb-1">
                  Email
                </label>
                <input
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  required
                  className="w-full rounded-xl border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand-violet"
                />
              </div>

              {/* Password */}
              <div className="mb-4">
                <label htmlFor="password" className="font-semibold text-sm text-gray-900 block mb-1">
                  Password
                </label>
                <input
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  type="password"
                  autoComplete="new-password"
                  placeholder="••••••••"
                  required
                  minLength={6}
                  className="w-full rounded-xl border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand-violet"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full font-bold text-white rounded-xl py-2 bg-brand-gradient-btn disabled:opacity-70 flex items-center justify-center gap-2"
              >
                {loading && (
                  <span className="inline-block w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                )}
                {loading ? "Creating account..." : "Create Account"}
              </button>
            </form>

            <p className="text-center text-gray-500 text-sm mt-4 mb-0">
              Already have an account?{" "}
              <Link to="/login" className="font-bold text-brand-violet">
                Log in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
