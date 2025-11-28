// src/pages/Browse.jsx
import { destinations } from "../data/travelData";
import HotelCard from "../components/HotelCard";

export default function Browse() {

  const allHotels = destinations.flatMap(d => d.hotels);

  return (
    <div className="min-h-screen bg-[#0b0b0b] text-yellow-300 px-4 py-6">
      <h2 className="text-3xl font-extrabold mb-8 tracking-wide drop-shadow">
        Hotels
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {allHotels.map(h => (
          <HotelCard key={h.id} hotel={h} />
        ))}
      </div>
    </div>
  );
}
