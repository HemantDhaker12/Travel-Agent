
// src/components/HotelCard.jsx
import { Link } from "react-router-dom";

export default function HotelCard({ hotel }) {
  const img = hotel.images && hotel.images.length ? hotel.images[0] : "";
  return (
    <div className="bg-[#111] border border-red-600 rounded-xl shadow-lg hover:shadow-red-500/40 transform hover:scale-[1.02] transition-all overflow-hidden">

      {/* Image */}
      <div className="h-48 bg-black rounded-t-xl overflow-hidden">
        <img
          src={img}
          alt={hotel.name}
          className="object-cover w-full h-full rounded-t-xl hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Card Body */}
      <div className="p-5 text-yellow-300">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="font-bold text-xl">{hotel.name}</h3>
            <div className="text-sm text-yellow-500 opacity-80">
              {hotel.location}
            </div>
          </div>

          {/* Right side ratings & price */}
          <div className="text-right">
            <div className="text-sm text-yellow-400">⭐ {hotel.rating}</div>
            <div className="text-2xl font-extrabold text-teal-300 drop-shadow">
              ₹{hotel.price_per_night}
            </div>
            <div className="text-xs text-yellow-500 opacity-70">/night</div>
          </div>
        </div>

        <p className="text-sm mt-2 text-yellow-400 opacity-90">
          {hotel.description}
        </p>

        {/* Buttons */}
        <div className="mt-4 flex items-center justify-between">
          <Link
            to={`/hotels/${hotel.id}`}
            className="text-yellow-300 underline hover:text-yellow-400 transition"
          >
            View
          </Link>

          <Link
            to="/quote"
            className="bg-orange-500 text-black font-semibold px-4 py-1 rounded-lg hover:bg-orange-400 transition"
          >
            Select
          </Link>
        </div>
      </div>
    </div>
  );
}
