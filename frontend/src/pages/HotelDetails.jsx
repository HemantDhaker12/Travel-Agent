// src/pages/HotelDetails.jsx
import { useParams, useNavigate } from "react-router-dom";
import { destinations } from "../data/travelData";

export default function HotelDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  // flatten all hotels from all destinations
  const allHotels = destinations.flatMap(dest => dest.hotels);

  // find hotel by ID
  const hotel = allHotels.find(h => String(h.id) === String(id));

  if (!hotel) return <div className="text-center text-red-600">Hotel not found</div>;

  return (
    <div className="grid md:grid-cols-3 gap-6">
      <div className="md:col-span-2">
        <img 
          src={hotel.images?.[0]} 
          alt={hotel.name}
          className="w-full h-96 object-cover rounded-lg shadow"
        />

        <div className="mt-4 flex gap-2">
          {hotel.images?.map((img, i) => (
            <img 
              key={i}
              src={img1}
              alt="thumb"
              className="w-24 h-16 object-cover rounded"
            />
          ))}
        </div>

        <h2 className="text-2xl font-bold mt-4">{hotel.name}</h2>
        <p className="text-gray-600 mt-2">{hotel.description}</p>
      </div>

      <aside className="bg-white p-4 rounded-lg shadow">
        <div className="text-right">
          <div className="text-lg font-bold">₹{hotel.price_per_night}</div>
          <div className="text-sm text-gray-500">/ night</div>
        </div>

        <div className="mt-4">
          <div className="text-sm">Choose dates & guests in Quote page</div>
          <button
            onClick={() => navigate("/quote")}
            className="mt-4 w-full bg-orange-500 text-white px-4 py-2 rounded"
          >
            Add to Quote
          </button>
        </div>
      </aside>
    </div>
  );
}
