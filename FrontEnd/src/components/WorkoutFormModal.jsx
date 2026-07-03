import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";

export default function WorkoutFormModal({ workout, onSave, onClose }) {
  const [name, setName] = useState("");
  const [duration, setDuration] = useState("");
  const [status, setStatus] = useState("Pending");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setName(workout?.name ?? "");
    setDuration(workout?.duration ?? "");
    setStatus(workout?.status ?? "Pending");
  }, [workout]);

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    try {
      await onSave({
        name: name.trim(),
        duration: Number(duration),
        status,
      });
    } finally {
      setSaving(false);
    }
  }

  return createPortal(
    <div className="fixed inset-0 w-full h-full z-[1050] flex items-center justify-center p-6 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-[1.5rem] shadow-lg w-full max-w-[480px] p-8 animate-pop-in">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-black text-gray-900 text-2xl mb-0">
            {workout ? "Edit Workout" : "New Workout"}
          </h2>

          <button
            type="button"
            onClick={onClose}
            className="flex items-center justify-center rounded-full p-0 w-8 h-8 bg-gray-100 hover:bg-gray-200 transition-colors"
          >
            <X size={16} color="#4b5563" />
          </button>
        </div>

        {/* Form */}
        <form className="flex flex-col gap-3" onSubmit={handleSubmit}>
          {/* Name */}
          <div>
            <label htmlFor="workout-name" className="font-semibold text-sm text-gray-900 block mb-1">
              Workout Name
            </label>
            <input
              id="workout-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              type="text"
              placeholder="e.g. Morning Run, Push Day"
              required
              className="w-full rounded-xl border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand-violet"
            />
          </div>

          {/* Duration */}
          <div>
            <label htmlFor="workout-duration" className="font-semibold text-sm text-gray-900 block mb-1">
              Duration (minutes)
            </label>
            <input
              id="workout-duration"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              type="number"
              placeholder="e.g. 45"
              min="1"
              required
              className="w-full rounded-xl border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand-violet"
            />
          </div>

          {/* Status */}
          <div>
            <label htmlFor="workout-status" className="font-semibold text-sm text-gray-900 block mb-1">
              Status
            </label>
            <select
              id="workout-status"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full rounded-xl border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand-violet"
            >
              <option value="Pending">⏳ Pending</option>
              <option value="In Progress">🔄 In Progress</option>
              <option value="Completed">✅ Completed</option>
            </select>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-xl font-semibold py-2 border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={saving}
              className="flex-1 rounded-xl font-bold text-white py-2 bg-brand-gradient-btn disabled:opacity-70 flex items-center justify-center gap-2"
            >
              {saving && (
                <span className="inline-block w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
              )}
              {saving ? "Saving..." : workout ? "Save Changes" : "Add Workout"}
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body
  );
}
