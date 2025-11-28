// src/pages/DestinationSelect.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";

const FALLBACK_IMG = "/mnt/data/c7176a35-c3f8-47ef-af9b-fe17a1635366.png"; // uploaded image

export default function DestinationSelect({ onSelect }) {
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDestinations();
  }, []);

  const fetchDestinations = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/destinations");
      setDestinations(res.data);
    } catch (error) {
      console.error("Error loading destinations:", error);
      alert("Failed to load destinations");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="text-center py-10 text-xl">Loading destinations...</div>;
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">
        🌍 Select Your Destination
      </h2>

      <div className="grid md:grid-cols-3 gap-6">
        {destinations.map((d) => (
          <button
            key={d._id}
            onClick={() => onSelect(d._id)}
            className="rounded-2xl overflow-hidden shadow-lg bg-white group hover:shadow-xl transition border border-gray-100"
          >
            <img
              src={d.image || FALLBACK_IMG}
              alt={d.name}
              className="w-full h-40 object-cover group-hover:scale-105 transition"
            />

            <div className="p-4 text-left">
              <h3 className="text-xl font-semibold text-gray-900">{d.name}</h3>
              <p className="text-sm text-gray-600 mt-1 line-clamp-2">
                {d.description}
              </p>

              <div className="mt-3 text-right">
                <span className="text-gold-600 font-semibold">View Details →</span>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
