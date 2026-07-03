import { useEffect, useState } from "react";

// ─── Profile Page ───────────────────────────────────────────────
// Fetches the logged-in user's details from GET /users/details
// Adjust API_BASE_URL / auth header logic to match how the rest
// of your app stores its token (e.g. context, cookie, etc.)

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function ProfilePage() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUserDetails = async () => {
      setLoading(true);
      setError(null);

      try {
        const token = localStorage.getItem("token");

        const res = await fetch(`${API_BASE_URL}/users/details`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
          },
        });

        if (!res.ok) {
          const body = await res.json().catch(() => ({}));
          throw new Error(body.error || `Request failed with status ${res.status}`);
        }

        const data = await res.json();
        setUser(data.result || data);
      } catch (err) {
        setError(err.message || "Something went wrong while loading your profile");
      } finally {
        setLoading(false);
      }
    };

    fetchUserDetails();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-pulse text-gray-500">Loading profile…</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-3">
        <p className="text-red-500 font-medium">Couldn't load your profile</p>
        <p className="text-gray-500 text-sm">{error}</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <p className="text-gray-500">No profile data found.</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="bg-white rounded-2xl shadow-md p-8">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 rounded-full bg-indigo-500 flex items-center justify-center text-white text-2xl font-semibold">
            {(user.name || user.email || "?").charAt(0).toUpperCase()}
          </div>
          <div>
            <h1 className="text-xl font-semibold text-gray-900">
              {user.name || "Unnamed User"}
            </h1>
            <p className="text-gray-500 text-sm">{user.email}</p>
          </div>
        </div>

        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-6">
          {user.id !== undefined && (
            <div>
              <dt className="text-xs uppercase tracking-wide text-gray-400">
                User ID
              </dt>
              <dd className="text-gray-800">{user.id}</dd>
            </div>
          )}

          {user.created_at && (
            <div>
              <dt className="text-xs uppercase tracking-wide text-gray-400">
                Member since
              </dt>
              <dd className="text-gray-800">
                {new Date(user.created_at).toLocaleDateString()}
              </dd>
            </div>
          )}

          {user.workout_count !== undefined && (
            <div>
              <dt className="text-xs uppercase tracking-wide text-gray-400">
                Total workouts
              </dt>
              <dd className="text-gray-800">{user.workout_count}</dd>
            </div>
          )}
        </dl>
      </div>
    </div>
  );
}
