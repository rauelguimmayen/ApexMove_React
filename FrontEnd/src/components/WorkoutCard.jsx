import { Clock, Pencil, Trash2, Check } from "lucide-react";

const statusStyles = {
  pending: "text-amber-600 border-amber-400 bg-amber-50",
  "in progress": "text-blue-600 border-blue-400 bg-blue-50",
  completed: "text-green-600 border-green-400 bg-green-50",
};

const cardGradients = [
  "linear-gradient(to right, #a855f7, #ec4899)",
  "linear-gradient(to right, #fb923c, #ef4444)",
  "linear-gradient(to right, #3b82f6, #9333ea)",
  "linear-gradient(to right, #ec4899, #f43f5e)",
  "linear-gradient(to right, #6366f1, #3b82f6)",
  "linear-gradient(to right, #2dd4bf, #06b6d4)",
];

function getGradient(workout) {
  const id = workout._id || workout.id || "";
  const str = String(id); // coerce number (or anything) to string first
  const index = str ? str.charCodeAt(0) % cardGradients.length : 0;
  return cardGradients[index];
}

export default function WorkoutCard({ workout, onEdit, onDelete, onComplete }) {
  const statusClass =
    statusStyles[workout.status?.toLowerCase().trim()] ??
    "text-gray-500 border-gray-400 bg-gray-50";

  return (
    <div className="bg-white rounded-[1.5rem] shadow overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:shadow-xl">
      {/* Color bar */}
      <div className="h-2" style={{ background: getGradient(workout) }} />

      <div className="p-4">
        {/* Title + Status */}
        <div className="flex items-start justify-between mb-3">
          <h3 className="font-black text-gray-900 text-base leading-snug mb-0">
            {workout.name}
          </h3>
          <span
            className={`rounded-full border font-bold text-xs ms-2 flex-shrink-0 px-2 py-1 ${statusClass}`}
          >
            {workout.status}
          </span>
        </div>

        {/* Duration */}
        <div className="flex items-center gap-1 text-gray-500 text-sm mb-4">
          <Clock size={14} />
          <span>{workout.duration} min</span>
        </div>

        {/* Actions */}
        <div className="flex gap-2 pt-3 border-t border-gray-200">
          {workout.status?.toLowerCase() !== "completed" && (
            <button
              onClick={() => onComplete(workout)}
              className="flex-1 rounded-xl font-semibold text-xs py-2 border border-gray-300 text-gray-700 flex items-center justify-center gap-1 hover:bg-green-50 hover:border-green-300 hover:text-green-600 transition-colors"
            >
              <Check size={13} /> Complete
            </button>
          )}
          <button
            onClick={() => onEdit(workout)}
            className="flex-1 rounded-xl font-semibold text-xs py-2 border border-gray-300 text-gray-700 flex items-center justify-center gap-1 hover:bg-purple-50 hover:border-purple-300 hover:text-purple-700 transition-colors"
          >
            <Pencil size={13} /> Edit
          </button>
          <button
            onClick={() => onDelete(workout)}
            className="flex-1 rounded-xl font-semibold text-xs py-2 border border-gray-300 text-gray-700 flex items-center justify-center gap-1 hover:bg-rose-50 hover:border-rose-300 hover:text-rose-600 transition-colors"
          >
            <Trash2 size={13} /> Delete
          </button>
        </div>
      </div>
    </div>
  );
}
