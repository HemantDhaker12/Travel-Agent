// src/components/Header.jsx
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="bg-[#0d0d0d]/90 w-screen  backdrop-blur-md border-b border-yellow-500/10 text-white py-4 shadow-xl">
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between">

        {/* LOGO */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="bg-yellow-400 text-black rounded-full w-10 h-10 flex items-center justify-center text-xl font-extrabold shadow-md group-hover:scale-110 transition">
            TQ
          </div>

          <div>
            <div className="font-extrabold text-lg tracking-wide text-yellow-300 group-hover:text-yellow-400 transition">
              TravelQuoter
            </div>
            <div className="text-sm opacity-80 text-gray-300">
              Instant professional quotes
            </div>
          </div>
        </Link>

        {/* NAVIGATION */}
        <nav className="flex items-center gap-5">

          <Link
            to="/hotels"
            className="bg-yellow-400 text-black px-4 py-2 rounded-lg font-semibold shadow-lg hover:bg-yellow-500 hover:shadow-yellow-300/40 transition"
          >
            Hotels
          </Link>

          <Link
            to="/quote"
            className="bg-yellow-400 text-black px-4 py-2 rounded-lg font-semibold shadow-lg hover:bg-yellow-500 hover:shadow-yellow-300/40 transition"
          >
            Build Quote
          </Link>

          <Link
            to="/saved-quotes"
            className="bg-yellow-400 text-black px-4 py-2 rounded-lg font-semibold shadow-lg hover:bg-yellow-500 hover:shadow-yellow-300/40 transition"
          >
            Saved Quotes
          </Link>
        </nav>

      </div>
    </header>
  );
}
