import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <>
      {/* HERO SECTION */}
      <section className="relative mt-0  min-h-screen bg-[url('/bg.jpg')] bg-cover bg-center bg-no-repeat flex items-center justify-center text-white px-2 w=500 ">

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/80 backdrop-blur-[2px]"></div>

        {/* Decorative glowing circles */}
        <div className="absolute top-20 left-10 w-40 h-40 bg-yellow-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-48 h-48 bg-blue-500/20 rounded-full blur-3xl animate-spin-slow"></div>

        {/* Main content */}
        <div className="relative w-full max-w-5xl mx-auto text-center">

          <h1 className="text-4xl md:text-7xl font-extrabold leading-tight drop-shadow-lg">
            Create Amazing Quotation
            <span className="text-yellow-400 drop-shadow-[0_0_12px_rgba(255,215,0,0.6)]">
              {" "}10× Faster
            </span>
          </h1>

          <p className="mt-6 text-lg md:text-2xl text-gray-200 font-light">
            Stunning, Branded Quotations Built in Under 60 Seconds.
          </p>

          <p className="mt-3 text-gray-300 max-w-2xl mx-auto text-sm md:text-lg">
            India's #1 Travel Quotation Builder for B2B Travel Agencies, Corporates & DMCs.
            Create beautiful PDFs, itineraries, and — powered by real data.
          </p>

          {/* CTA Buttons */}
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              to="/quote"
              className="px-10 py-4 bg-yellow-400 text-black text-lg font-semibold rounded-lg shadow-[0_0_25px_rgba(255,215,0,0.4)] hover:shadow-yellow-400/70 hover:scale-105 transition-all"
            >
              Start Quoting →
            </Link>

            <Link
              to="/hotels"
              className="px-10 py-4 border border-yellow-400 text-yellow-300 text-lg rounded-lg hover:bg-yellow-500 hover:text-black hover:scale-105 transition-all"
            >
              Browse Hotels
            </Link>
          </div>

          {/* Trust Badges */}
          <div className="mt-14 flex flex-wrap justify-center gap-8 text-sm md:text-base text-gray-300">
            <div className="flex items-center gap-2">
              <span className="text-yellow-400">★</span> Trusted by 500+ Agencies
            </div>
            <div className="flex items-center gap-2">
              ⏱ Saved 40,000+ Hours
            </div>
            <div className="flex items-center gap-2">
              ⭐ Rated 4.9/5
            </div>
          </div>
        </div>
      </section>

      {/* FEATURE SECTION BELOW HERO */}
      <section className="bg-black/80  py-20 px-6 md:px-16">
        <h2 className="text-3xl md:text-5xl font-extrabold text-center text-white">
          Why Agents Love Our Quotation Builder
        </h2>

        <div className="max-w-6xl mx-auto mt-14 grid grid-cols-1 md:grid-cols-3 gap-10">

          {/* Card 1 */}
          <div className="p-8 bg-white border border-gray-200 shadow-xl rounded-2xl hover:shadow-2xl transition">
            <div className="text-4xl mb-4">⚡</div>
            <h3 className="text-xl font-bold">Instant PDF Creation</h3>
            <p className="mt-2 text-gray-600">
              Generate premium travel quotations within seconds — fully formatted & client-ready.
            </p>
          </div>

          {/* Card 2 */}
          <div className="p-8 bg-white border border-gray-200 shadow-xl rounded-2xl hover:shadow-2xl transition">
            <div className="text-4xl mb-4">🏨</div>
            <h3 className="text-xl font-bold">Hotel, Activity, Transport DB</h3>
            <p className="mt-2 text-gray-600">
              Choose from pre-loaded curated options or add your custom selections.
            </p>
          </div>

          {/* Card 3 */}
          <div className="p-8 bg-white border border-gray-200 shadow-xl rounded-2xl hover:shadow-2xl transition">
            <div className="text-4xl mb-4">🎯</div>
            <h3 className="text-xl font-bold">Designed to Convert</h3>
            <p className="mt-2 text-gray-600">
              Professional designs that make your agency stand out — win more clients effortlessly.
            </p>
          </div>
        </div>
      </section>
      
    </>
  );
}
