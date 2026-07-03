import { Link, useNavigate } from "react-router-dom";
import { AlertTriangle, Home, ArrowLeft } from "lucide-react";

export default function ErrorPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-brand-gradient">
      <div className="w-full max-w-[480px] text-center">
        {/* Icon */}
        <div className="w-24 h-24 mx-auto mb-4 rounded-full flex items-center justify-center bg-white/15 backdrop-blur-md">
          <AlertTriangle size={48} color="white" />
        </div>

        {/* Code */}
        <h1 className="font-black text-[8rem] leading-none mb-2 bg-gradient-to-br from-white to-white/50 bg-clip-text text-transparent">
          404
        </h1>

        {/* Message */}
        <h2 className="font-bold text-white text-2xl mb-2">Page Not Found</h2>
        <p className="text-white/70 mb-10">
          Oops! The page you're looking for doesn't exist or has been moved.
        </p>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            to="/"
            className="font-bold text-white rounded-xl py-2 px-4 flex items-center justify-center gap-2 bg-brand-gradient-btn hover:opacity-90 transition-opacity"
          >
            <Home size={16} /> Go to Homepage
          </Link>

          <button
            onClick={() => navigate(-1)}
            className="font-semibold rounded-xl py-2 px-4 flex items-center justify-center gap-2 bg-white/15 text-white border border-white/30"
          >
            <ArrowLeft size={16} /> Go Back
          </button>
        </div>
      </div>
    </div>
  );
}
