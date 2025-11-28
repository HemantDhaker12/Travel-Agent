import React, { useEffect, useState } from "react";
import axios from "axios";

export default function SavedQuotes() {
  const [quotes, setQuotes] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadQuotes = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/saved-quotes");
      setQuotes(res.data || []);
    } catch (error) {
      console.error("Failed to load saved quotes:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadQuotes();
  }, []);

  if (loading) {
    return (
      <div className="p-6 text-center text-lg text-yellow-300 animate-pulse bg-[#0c0c0c] min-h-screen">
        Loading saved quotes...
      </div>
    );
  }

  if (quotes.length === 0) {
    return (
      <div className="p-6 text-center text-lg text-gray-400 bg-[#0c0c0c] min-h-screen">
        No saved quotes found.
      </div>
    );
  }

  return (
    <div className="l  p-6  bg-[#0c0c0c] text-white">
      <h2 className="text-3xl font-extrabold mb-8 text-yellow-300 tracking-wide drop-shadow-md">
        Saved Quotes
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {quotes.map((q) => (
          <div
            key={q.id}
            className="p-5 rounded-xl bg-[#111] border border-yellow-500/20 shadow-lg hover:shadow-yellow-500/30 transition-all hover:scale-[1.01]"
          >
            <div className="text-xl font-bold text-yellow-300">
              {q.destination} — {q.days} Days / {q.nights} Nights
            </div>

            <div className="text-sm text-gray-400 mt-1">
              {q.adults} Adults, {q.children} Children
            </div>

            <div className="mt-3 text-sm text-gray-300">
              <strong className="text-yellow-400">Hotel:</strong> {q.hotel?.name} ({q.hotel?.room_type})
            </div>

            <div className="text-sm text-gray-300">
              <strong className="text-yellow-400">Transport:</strong> {q.transport?.type}
            </div>

            {q.total_price && (
              <div className="mt-4 text-xl font-extrabold text-green-400">
                ₹ {q.total_price}
              </div>
            )}

           
          </div>
        ))}
      </div>
    </div>
  );
}
