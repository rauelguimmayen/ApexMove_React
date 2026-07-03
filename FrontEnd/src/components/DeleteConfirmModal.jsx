import { createPortal } from "react-dom";
import { Trash2 } from "lucide-react";

export default function DeleteConfirmModal({ workoutName, onConfirm, onCancel }) {
  return createPortal(
    <div className="fixed inset-0 w-full h-full flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm z-[1050]">
      <div className="bg-white rounded-[1.5rem] shadow-lg w-full max-w-[360px] p-8 text-center animate-pop-in">
        {/* Icon */}
        <div className="inline-flex items-center justify-center rounded-full mb-4 w-14 h-14 bg-red-100">
          <Trash2 size={28} color="#ef4444" />
        </div>

        <h2 className="font-black text-gray-900 text-lg mb-1">Delete Workout?</h2>
        <p className="text-gray-500 text-sm mb-4">
          Are you sure you want to delete{" "}
          <strong className="text-gray-900">"{workoutName}"</strong>? This can't be
          undone.
        </p>

        <div className="flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 rounded-xl font-semibold py-2 border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 rounded-xl font-bold text-white py-2 bg-red-500 hover:bg-red-600 transition-colors"
          >
            Delete
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
