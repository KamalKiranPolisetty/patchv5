"use client";
import { useState } from "react";
import toast from "react-hot-toast";

interface FeedbackFormProps {
  incidentId: string;
  existingRating?: number;
  existingComments?: string;
}

export default function FeedbackForm({ incidentId, existingRating, existingComments }: FeedbackFormProps) {
  const [rating, setRating] = useState<number>(existingRating ?? 0);
  const [comments, setComments] = useState(existingComments ?? "");
  const [submitted, setSubmitted] = useState(!!existingRating);

  async function handleSubmit() {
    if (!rating) return toast.error("Please select a rating");
    const res = await fetch(`/api/incidents/${incidentId}/feedback`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ rating, comments }),
    });
    if (res.ok) {
      setSubmitted(true);
      toast.success("Feedback submitted!");
    }
  }

  if (submitted) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-xl p-5 text-center" data-testid="feedback-submitted">
        <p className="text-green-700 font-medium">Thanks for your feedback! ⭐ {rating}/5</p>
        {comments && <p className="text-sm text-slate-500 mt-1">{comments}</p>}
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5" data-testid="feedback-form">
      <h2 className="text-base font-semibold text-slate-800 mb-4" data-testid="feedback-heading">
        How was your experience?
      </h2>
      <div className="flex gap-2 mb-4" data-testid="feedback-stars">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            onClick={() => setRating(star)}
            className={`text-2xl transition ${star <= rating ? "opacity-100" : "opacity-30"} hover:opacity-80`}
            data-testid={`feedback-star-${star}`}
          >
            ⭐
          </button>
        ))}
      </div>
      <textarea
        value={comments}
        onChange={(e) => setComments(e.target.value)}
        placeholder="Optional comments…"
        rows={3}
        className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 mb-3"
        data-testid="feedback-comments-input"
      />
      <button
        onClick={handleSubmit}
        className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-4 py-2 text-sm font-medium transition"
        data-testid="feedback-submit-btn"
      >
        Submit Feedback
      </button>
    </div>
  );
}
