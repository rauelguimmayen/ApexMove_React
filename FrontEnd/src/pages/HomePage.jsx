import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Zap,
  CalendarCheck,
  Activity,
  Trophy,
} from "lucide-react";

export default function HomePage() {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      navigate("/");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="min-h-screen bg-brand-gradient">
      {/* Header */}
      <header className="sticky top-0 z-20 border-b border-white/20 bg-white/10 backdrop-blur-md">
        <div className="max-w-[960px] mx-auto py-4 px-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-white/20">
              <img src="./images/apexmovelogo.png"/>
            </div>
            <Link to="/">
              <span className="font-black text-white text-lg">ApexMove</span>
            </Link>
          </div>

          <div className="flex items-center gap-2">
            <Link
              to="/login"
              className="text-white border border-white/30 rounded-lg px-3 py-1.5"
            >
              Log in
            </Link>

            <Link
              to="/register"
              className="font-bold bg-white text-brand-violet rounded-lg px-3 py-1.5"
            >
              Get Started
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <main className="max-w-[960px] mx-auto px-4 py-16">
        <section className="max-w-[760px] mx-auto text-center py-12">
          <div className="w-[84px] h-[84px] mx-auto mb-6 rounded-full flex items-center justify-center bg-white/15 backdrop-blur-md">
            <Zap color="white" size={42} />
          </div>

          <h1 className="font-black text-white leading-none mb-4 text-[clamp(2.4rem,7vw,4.75rem)]">
            Track your workouts. Stay consistent.
          </h1>

          <p className="text-white/70 max-w-[620px] mx-auto text-xl">
            FitTrack helps you log workouts, monitor progress, and keep your fitness routine moving.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center mt-4">
            <Link
              to="/register"
              className="min-w-[180px] font-bold py-3 px-5 bg-white text-brand-violet rounded-xl"
            >
              Create Account
            </Link>

            <Link
              to="/login"
              className="min-w-[180px] font-bold py-3 px-5 text-white border border-white/35 rounded-xl"
            >
              I already have an account
            </Link>
          </div>
        </section>

        {/* Preview Stats */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-3 pb-8">
          <div className="rounded-2xl border border-white/20 bg-white/[.14] backdrop-blur-md p-6">
            <CalendarCheck color="white" size={28} />
            <h2 className="font-black text-white text-2xl mb-1 mt-3">Plan</h2>
            <p className="text-white/70 text-sm mb-0">
              Add workouts with duration and status.
            </p>
          </div>

          <div className="rounded-2xl border border-white/20 bg-white/[.14] backdrop-blur-md p-6">
            <Activity color="white" size={28} />
            <h2 className="font-black text-white text-2xl mb-1 mt-3">Track</h2>
            <p className="text-white/70 text-sm mb-0">
              View pending, in-progress, and completed workouts.
            </p>
          </div>

          <div className="rounded-2xl border border-white/20 bg-white/[.14] backdrop-blur-md p-6">
            <Trophy color="white" size={28} />
            <h2 className="font-black text-white text-2xl mb-1 mt-3">Improve</h2>
            <p className="text-white/70 text-sm mb-0">
              Build momentum by completing workouts consistently.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
