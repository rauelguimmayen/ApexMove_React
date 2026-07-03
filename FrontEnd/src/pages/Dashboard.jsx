import { useState, useEffect, useMemo, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { LogOut, Plus, Zap } from "lucide-react";
import { Notyf } from "notyf";
import WorkoutCard from "../components/WorkoutCard.jsx";
import WorkoutFormModal from "../components/WorkoutFormModal.jsx";
import DeleteConfirmModal from "../components/DeleteConfirmModal.jsx";
import { useGlobalStore } from "../context/GlobalContext.jsx";
import api from "../api";

const notyf = new Notyf();

function getWorkoutId(workout) {
  return workout._id || workout.id;
}

function getErrorMessage(err, fallback) {
  return err.response?.data?.message || err.message || fallback;
}

export default function Dashboard() {
  const navigate = useNavigate();
  const { user, getUserDetails, logout } = useGlobalStore();

  const [workouts, setWorkouts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingWorkout, setEditingWorkout] = useState(null);
  const [deletingWorkout, setDeletingWorkout] = useState(null);

  const handleLogout = useCallback(() => {
    logout();
    navigate("/");
  }, [logout, navigate]);

  const handleAuthError = useCallback(
    (err) => {
      if (err.response?.status === 401 || err.response?.status === 403) {
        handleLogout();
        return true;
      }
      return false;
    },
    [handleLogout]
  );

  // ─── Data Loading ─────────────────────────────────────────────────────────
  const loadData = useCallback(async () => {
    setError("");
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        navigate("/login");
        return;
      }
      await getUserDetails(token);
      const { data } = await api.get("/workouts/getMyWorkouts");
      setWorkouts(Array.isArray(data) ? data : data.workouts || []);
    } catch (err) {
      if (handleAuthError(err)) return;
      const message = getErrorMessage(err, "Failed to load workouts.");
      setError(message);
      notyf.error(message);
    } finally {
      setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ─── CRUD ─────────────────────────────────────────────────────────────────
  async function handleSave(formData) {
    setError("");
    try {
      if (editingWorkout) {
        const id = getWorkoutId(editingWorkout);
        const { data } = await api.put(`/workouts/updateWorkout/${id}`, formData);
        const updated = data.result || data.workout || data.updatedWorkout || data;
        setWorkouts((prev) =>
          prev.map((w) => (getWorkoutId(w) === id ? { ...w, ...updated, ...formData } : w))
        );
        notyf.success("Workout updated");
      } else {
        const { data } = await api.post("/workouts/addWorkout", formData);
        const created = data.result || data.workout || data.newWorkout || data;
        setWorkouts((prev) => [created, ...prev]);
        notyf.success("Workout added");
      }
      closeForm();
    } catch (err) {
      console.log("Add workout error:", err.response?.data || err);
      if (handleAuthError(err)) return;
      const message = getErrorMessage(err, "Failed to save workout.");
      setError(message);
      notyf.error(message);
    }
  }

  async function handleDelete() {
    if (!deletingWorkout) return;
    setError("");
    try {
      const id = getWorkoutId(deletingWorkout);
      await api.delete(`/workouts/deleteWorkout/${id}`);
      setWorkouts((prev) => prev.filter((w) => getWorkoutId(w) !== id));
      setDeletingWorkout(null);
      notyf.success("Workout deleted");
    } catch (err) {
      if (handleAuthError(err)) return;
      const message = getErrorMessage(err, "Failed to delete workout.");
      setError(message);
      notyf.error(message);
    }
  }

  async function handleComplete(workout) {
    setError("");
    try {
      const id = getWorkoutId(workout);
      const { data } = await api.patch(`/workouts/completeWorkoutStatus/${id}`);
      const updated = data.result || data.workout || data.updatedWorkout || data;
      setWorkouts((prev) =>
        prev.map((w) => (getWorkoutId(w) === id ? { ...w, ...updated } : w))
      );
      notyf.success("Workout marked as completed");
    } catch (err) {
      if (handleAuthError(err)) return;
      const message = getErrorMessage(err, "Failed to update workout status.");
      setError(message);
      notyf.error(message);
    }
  }

  // ─── UI Helpers ───────────────────────────────────────────────────────────
  function handleEdit(workout) {
    setEditingWorkout(workout);
    setShowForm(true);
  }

  function openCreate() {
    setEditingWorkout(null);
    setShowForm(true);
  }

  function closeForm() {
    setShowForm(false);
    setEditingWorkout(null);
  }

  // ─── Computed ─────────────────────────────────────────────────────────────
  const normalize = (s) => s?.toLowerCase().trim();

  const stats = useMemo(
    () => [
      { label: "Total", value: workouts.length, bg: "rgba(255,255,255,0.2)" },
      {
        label: "In Progress",
        value: workouts.filter((w) => normalize(w.status) === "in progress").length,
        bg: "rgba(96,165,250,0.3)",
      },
      {
        label: "Completed",
        value: workouts.filter((w) => normalize(w.status) === "completed").length,
        bg: "rgba(74,222,128,0.3)",
      },
    ],
    [workouts]
  );

  return (
    <div className="min-h-screen bg-brand-gradient">
      {/* Header */}
      <header className="sticky top-0 border-b border-white/20 bg-white/10 backdrop-blur-md z-10">
        <div className="max-w-[960px] mx-auto py-3 px-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 flex items-center justify-center rounded-xl bg-white/20">
              <img src="./images/apexmovelogo.png"/>
            </div>
            <span className="font-black text-white text-lg">ApexMove</span>
          </div>

          <div className="flex items-center gap-3">
            {user.email && (
              <span className="text-white/70 text-sm hidden sm:block">{user.email}</span>
            )}
            <button
              onClick={handleLogout}
              className="flex items-center gap-1 text-white border border-white/30 rounded-lg px-3 py-1 text-sm"
            >
              <LogOut size={16} /> Logout
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-[960px] mx-auto px-4 py-12">
        {/* Hero */}
        <div className="mb-4">
          <h1 className="font-black text-white text-4xl sm:text-5xl mb-1">Your Workouts</h1>
          <p className="text-white/70 text-xl">Stay consistent. Stay strong.</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl p-3 text-center border border-white/20 backdrop-blur-md"
              style={{ background: stat.bg }}
            >
              <div className="font-black text-white text-3xl">{stat.value}</div>
              <div className="text-white/70 text-sm font-medium">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Toolbar */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-white font-bold text-lg mb-0">All Workouts</h2>
          <button
            onClick={openCreate}
            className="font-bold shadow flex items-center gap-2 rounded-xl px-3 py-2 bg-white text-brand-violet"
          >
            <Plus size={16} /> Add Workout
          </button>
        </div>

        {/* Error */}
        {error && (
          <div className="bg-red-50 text-red-700 border border-red-200 py-2 px-3 text-sm rounded-xl mb-3" role="alert">
            {error}
          </div>
        )}

        {/* Loading */}
        {loading ? (
          <div className="flex justify-center py-16">
            <div
              className="w-10 h-10 rounded-full border-4 border-white/30 border-t-white animate-spin"
              role="status"
            >
              <span className="sr-only">Loading...</span>
            </div>
          </div>
        ) : workouts.length === 0 ? (
          /* Empty state */
          <div className="text-center py-16">
            <div className="inline-flex items-center justify-center rounded-full mb-4 w-20 h-20 bg-white/10">
              <Zap size={40} color="rgba(255,255,255,0.5)" />
            </div>
            <p className="text-white text-xl font-semibold mb-1">No workouts yet!</p>
            <p className="text-white/70">Add your first workout to get started.</p>
          </div>
        ) : (
          /* Workout Grid */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {workouts.map((workout) => (
              <WorkoutCard
                key={getWorkoutId(workout)}
                workout={workout}
                onEdit={handleEdit}
                onDelete={setDeletingWorkout}
                onComplete={handleComplete}
              />
            ))}
          </div>
        )}
      </main>

      {/* Workout Form Modal */}
      {showForm && (
        <WorkoutFormModal workout={editingWorkout} onSave={handleSave} onClose={closeForm} />
      )}

      {/* Delete Confirm Modal */}
      {deletingWorkout && (
        <DeleteConfirmModal
          workoutName={deletingWorkout.name}
          onConfirm={handleDelete}
          onCancel={() => setDeletingWorkout(null)}
        />
      )}
    </div>
  );
}
