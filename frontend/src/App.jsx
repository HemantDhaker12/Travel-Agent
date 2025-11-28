// src/App.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Browse from "./pages/Browse";
import QuoteBuilder from "./pages/QuoteBuilder";
import HotelDetails from "./pages/HotelDetails";
import Header from "./components/Header";
import SavedQuotes from "./pages/SavedQuotes";

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gradient-to-b from-white to-slate-50">
        <Header />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/hotels" element={<Browse />} />
          <Route path="/hotels/:id" element={<HotelDetails />} />
          <Route path="/quote" element={<QuoteBuilder />} />
          <Route path="/saved-quotes" element={<SavedQuotes />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
