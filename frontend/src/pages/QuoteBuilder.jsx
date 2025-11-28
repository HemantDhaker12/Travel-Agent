// frontend/src/pages/QuoteBuilder.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";

/*
  QuoteBuilder.jsx
  - Fetches destinations list and a selected destination's full data (hotels/activities/transports)
  - Builds payload exactly matching backend expectation
  - Calculates totals using the same logic as backend/pricing.py
  - Posts to /generate-professional-pdf and downloads PDF
  - AUTO-SAVE (Option B): saves only important fields to sessionStorage and restores them on load
*/

/* Backend base URL — change if your backend runs on different host/port */
const API_BASE = "http://127.0.0.1:8000";

/* sessionStorage key for saved important fields (option B) */
const LS_KEY = "quotebuilder_v2_important";

function safeNumber(v, fallback = 0) {
  // Accept strings or numbers, ensure non-negative numeric
  const n = Number(v);
  if (Number.isFinite(n) && n >= 0) return n;
  return fallback;
}

export default function QuoteBuilder() {
  // Step UI state (feature: reveal next box when previous completed)
  const [step, setStep] = useState(1);

  // data lists
  const [destinations, setDestinations] = useState([]);
  const [destinationFull, setDestinationFull] = useState(null); // { destination, hotels, activities, transports }

  // selection state
  const [selectedDestinationId, setSelectedDestinationId] = useState("");
  const [destinationName, setDestinationName] = useState(""); // if user types custom name

  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [days, setDays] = useState(1);
  const [nights, setNights] = useState(0);

  const [selectedHotelId, setSelectedHotelId] = useState("");
  const [selectedTransportId, setSelectedTransportId] = useState("");
  const [selectedActivityIds, setSelectedActivityIds] = useState([]);

  // occupancy / meal / extras
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [mealPlan, setMealPlan] = useState("CP");
  const [mealPricePerPersonPerDay, setMealPricePerPersonPerDay] = useState(25);

  // extra beds
  const [extraBeds, setExtraBeds] = useState([]); // array of { type: "child"|"adult", price: number }

  // transport extras
  const [airportPickup, setAirportPickup] = useState(false);
  const [airportDrop, setAirportDrop] = useState(false);
  const [airportCharges, setAirportCharges] = useState(0);

  // additional charges
  const [visaFee, setVisaFee] = useState(0);
  const [insurance, setInsurance] = useState(0);
  const [guideFee, setGuideFee] = useState(0);
  const [weekendSurcharge, setWeekendSurcharge] = useState(0);
  const [festiveSurcharge, setFestiveSurcharge] = useState(0);

  // misc
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [pdfUrl, setPdfUrl] = useState("");

  // --- restore important fields from sessionStorage (Option B) ---
  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(LS_KEY);
      if (!raw) return;
      const data = JSON.parse(raw);
      if (data.selectedDestinationId) setSelectedDestinationId(data.selectedDestinationId);
      if (data.destinationName) setDestinationName(data.destinationName);
      if (data.startDate) setStartDate(data.startDate);
      if (data.endDate) setEndDate(data.endDate);
      if (data.selectedHotelId) setSelectedHotelId(data.selectedHotelId);
      if (typeof data.adults !== "undefined") setAdults(safeNumber(data.adults, 2));
      if (typeof data.children !== "undefined") setChildren(safeNumber(data.children, 0));
      if (data.mealPlan) setMealPlan(data.mealPlan);
    } catch (e) {
      console.warn("Failed to restore saved quote (sessionStorage)", e);
    }
  }, []);

  // --- save important fields into sessionStorage on change (Option B) ---
  useEffect(() => {
    const payload = {
      selectedDestinationId,
      destinationName,
      startDate,
      endDate,
      selectedHotelId,
      adults,
      children,
      mealPlan,
    };
    try {
      sessionStorage.setItem(LS_KEY, JSON.stringify(payload));
    } catch (e) {
      // ignore quota exceptions
    }
  }, [selectedDestinationId, destinationName, startDate, endDate, selectedHotelId, adults, children, mealPlan]);

  // --- fetch destinations list on mount --- (list endpoint returns simple docs)
  useEffect(() => {
    (async () => {
      try {
        const res = await axios.get(`${API_BASE}/destinations`);
        setDestinations(res.data || []);
      } catch (err) {
        console.error("Failed to load destinations:", err);
      }
    })();
  }, []);

  // --- load full destination data when user selects a destination id ---
  useEffect(() => {
    if (!selectedDestinationId) {
      setDestinationFull(null);
      return;
    }
    (async () => {
      try {
        const res = await axios.get(`${API_BASE}/destinations/${selectedDestinationId}/full`);
        setDestinationFull(res.data || null);

        // preselect first hotel/transport if available
        if (res.data?.hotels?.length && !selectedHotelId) setSelectedHotelId(res.data.hotels[0].id);
        if (res.data?.transports?.length && !selectedTransportId) setSelectedTransportId(res.data.transports[0].id);
        setSelectedActivityIds([]); // reset activities when changing destination
      } catch (err) {
        console.error("Failed to load destination details:", err);
        setDestinationFull(null);
      }
    })();
    // intentionally don't include selectedHotelId or selectedTransportId in deps
    // to avoid infinite loop when we set defaults above
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedDestinationId]);

  // --- compute days/nights when dates change ---
  useEffect(() => {
    if (!startDate || !endDate) {
      setDays(1);
      setNights(0);
      return;
    }
    const s = new Date(startDate);
    const e = new Date(endDate);
    if (isNaN(s.getTime()) || isNaN(e.getTime()) || e < s) {
      setDays(1);
      setNights(0);
      return;
    }
    const diff = Math.round((e - s) / (1000 * 60 * 60 * 24));
    setNights(diff);
    setDays(diff + 1);
  }, [startDate, endDate]);

  // --- toggle activity selection ---
  const toggleActivity = (id) => {
    setSelectedActivityIds((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);
  };

  // --- helper: find selected objects ---
  const hotels = destinationFull?.hotels || [];
  const activities = destinationFull?.activities || [];
  const transports = destinationFull?.transports || [];

  const selectedHotel = hotels.find((h) => String(h.id) === String(selectedHotelId));
  const selectedTransport = transports.find((t) => String(t.id) === String(selectedTransportId));
  const selectedActivities = activities.filter((a) => selectedActivityIds.includes(String(a.id)));

  // --- pricing calculations using same logic as backend/pricing.py ---
  const calcHotelCost = () => {
    if (!selectedHotel) return 0;
    const nightsN = safeNumber(nights, 0);
    const base = Number(selectedHotel.price_per_night || 0) * nightsN;
    let extra_beds_cost = 0;
    for (const b of extraBeds) {
      extra_beds_cost += safeNumber(b.price, 0) * nightsN;
    }
    const subtotal = base + extra_beds_cost;
    const taxPercent = safeNumber(selectedHotel.tax_percent ?? 10, 10); // default to 10 if missing
    const tax = subtotal * (taxPercent / 100);
    return subtotal + tax;
  };

  const calcMealCost = () => {
    const people = safeNumber(adults, 0) + safeNumber(children, 0);
    return safeNumber(mealPricePerPersonPerDay, 0) * people * safeNumber(days, 1);
  };

  const calcTransportCost = () => {
    if (!selectedTransport) return 0;
    const base = Number(selectedTransport.price_per_day || 0) * safeNumber(days, 1);
    const airport = (airportPickup || airportDrop) ? safeNumber(airportCharges, 0) : 0;
    return base + airport;
  };

  const calcActivityCost = () => {
    const people = safeNumber(adults, 0) + safeNumber(children, 0);
    let total = 0;
    for (const a of selectedActivities) {
      total += Number(a.price || 0) * people;
    }
    return total;
  };

  const calcAdditional = () => {
    return (
      safeNumber(visaFee, 0) +
      safeNumber(insurance, 0) +
      safeNumber(guideFee, 0) +
      safeNumber(weekendSurcharge, 0) +
      safeNumber(festiveSurcharge, 0)
    );
  };

  const hotelCost = calcHotelCost();
  const mealCost = calcMealCost();
  const transportCost = calcTransportCost();
  const activityCost = calcActivityCost();
  const additionalCost = calcAdditional();

  const subtotal = hotelCost + mealCost + transportCost + activityCost + additionalCost;
  const tax = subtotal * 0.05; // global 5% tax as in pricing.py
  const grandTotal = subtotal + tax;

  // --- build payload that EXACTLY matches backend model ---
  const buildPayload = () => {
    // prepare extra beds
    const extra_beds_arr = extraBeds.map((b) => ({
      type: b.type,
      price: safeNumber(b.price, 0),
    }));

    // hotel payload
    const hotelPayload = {
      name: selectedHotel ? selectedHotel.name : "",
      room_type: "Standard",
      price_per_night: safeNumber(selectedHotel?.price_per_night || 0, 0),
      meal_plan: mealPlan,
      extra_beds: extra_beds_arr,
      tax_percent: safeNumber(selectedHotel?.tax_percent ?? 10, 10),
    };

    // transport payload
    const transportPayload = {
      type: selectedTransport ? selectedTransport.type : "",
      price_per_day: safeNumber(selectedTransport?.price_per_day || 0, 0),
      airport_pickup: Boolean(airportPickup),
      airport_drop: Boolean(airportDrop),
      airport_charges: safeNumber(airportCharges, 0),
    };

    // meals payload — backend only needs these 4 fields
    const mealsPayload = {
      breakfast: mealPlan === "CP" || mealPlan === "AP" || mealPlan === "AI",
      lunch: mealPlan === "MAP" || mealPlan === "AP" || mealPlan === "AI",
      dinner: mealPlan === "AP" || mealPlan === "AI",
      price_per_person_per_day: safeNumber(mealPricePerPersonPerDay, 0),
    };

    // activities payload
    const activitiesPayload = selectedActivities.map((a) => ({
      name: a.name,
      price: safeNumber(a.price, 0),
      private: Boolean(a.private ?? false),
      ticket_included: Boolean(a.ticket_included ?? true),
    }));

    // additional payload
    const additionalPayload = {
      visa_fee: safeNumber(visaFee, 0),
      insurance: safeNumber(insurance, 0),
      guide_fee: safeNumber(guideFee, 0),
      weekend_surcharge: safeNumber(weekendSurcharge, 0),
      festive_surcharge: safeNumber(festiveSurcharge, 0),
    };

    return {
      destination: destinationName || destinationFull?.destination?.name || "",
      days: safeNumber(days, 1),
      nights: safeNumber(nights, 0),
      adults: safeNumber(adults, 0),
      children: safeNumber(children, 0),
      hotel: hotelPayload,
      transport: transportPayload,
      meals: mealsPayload,
      activities: activitiesPayload,
      additional: additionalPayload,
      notes: String(notes || ""),
    };
  };

  // --- generate professional PDF (download blob) ---
  const generatePdf = async () => {
    // basic validation
    if (!destinationName && !selectedDestinationId) {
      alert("Please select or type a destination.");
      return;
    }
    if (!startDate || !endDate) {
      alert("Please select start & end dates.");
      return;
    }
    if (!selectedHotelId) {
      alert("Please select a hotel.");
      return;
    }

    const payload = buildPayload();
    setLoading(true);
    try {
      const res = await axios.post(`${API_BASE}/generate-professional-pdf`, payload, {
        responseType: "blob",
        headers: { "Content-Type": "application/json" },
      });

      // download the returned pdf blob
      const blob = new Blob([res.data], { type: "application/pdf" });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "Travel_Quotation.pdf";
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error("PDF generation failed:", err);
      alert("PDF generation failed. Check backend logs and make sure payload matches backend model. See console.");
    } finally {
      setLoading(false);
    }
  };

  // --- Save Quote to DB (simple endpoint) ---
  const saveQuoteToDB = async () => {
    try {
      const payload = buildPayload();
      // Add totals for saved view
      payload.total_price = grandTotal;
      const res = await axios.post(`${API_BASE}/save-quote`, payload);
      alert("Quote saved successfully!");
    } catch (err) {
      console.error("Save quote error:", err);
      alert("Failed to save quote.");
    }
  };

  // ---------- small helpers for step auto-advance ----------
  useEffect(() => {
    if ((selectedDestinationId || destinationName) && step === 1) {
      const t = setTimeout(() => setStep(2), 200);
      return () => clearTimeout(t);
    }
  }, [selectedDestinationId, destinationName, step]);

  useEffect(() => {
    if (startDate && endDate && step === 2) {
      const t = setTimeout(() => setStep(3), 200);
      return () => clearTimeout(t);
    }
  }, [startDate, endDate, step]);

  // --- small UI (kept minimal) ---
  return (
   <div className="bg-black/50">
     <div className="max-w-[1100px] mx-auto bg-black/90 mt-2 mb-3 font-sans px-4">
      <div className="rounded-xl overflow-hidden p-6">
        <div className="rounded-lg p-6 shadow-lg border border-gray-100">
          <div className="flex flex-col md:flex-row md:gap-8">
            <div className="flex-1">
              <h1 className="text-2xl font-bold text-white">Build Travel Quotation</h1>
              <p className="text-sm text-gray-600 mt-1 text-white">Select destination, dates and options — generate client-ready PDF.</p>

              {/* STEP 1 - Destination */}
              <div className={`mt-6 ${step === 1 ? "" : "opacity-60 pointer-events-none"}`}>
                <label className="block text-sm text-white">Destination (select):</label>
                <select
                  value={selectedDestinationId}
                  onChange={(e) => {
                    setSelectedDestinationId(e.target.value);
                    setDestinationName("");
                  }}
                  className="block w-full mt-2 p-3 rounded-md border"
                >
                  <option value="">-- choose --</option>
                  {destinations.map((d) => (
                    <option key={d.id || d._id} value={d.id || d._id}>
                      {d.name}
                    </option>
                  ))}
                </select>

                <label className="block mt-4 text-sm"></label>
                <input
                  value={destinationName}
                  onChange={(e) => {
                    setDestinationName(e.target.value);
                    setSelectedDestinationId("");
                  }}
                  className="w-full mt-2 p-3 rounded-md border"
                  placeholder="e.g. Dubai"
                />

                <div className="mt-4 flex justify-end">
                  <button onClick={() => setStep(2)} disabled={!selectedDestinationId && !destinationName} className="px-6 py-2 rounded-md bg-amber-400">
                    Next
                  </button>
                </div>
              </div>

              {/* STEP 2 - Dates */}
              <div className={`mt-6 ${step === 2 ? "" : "opacity-60 pointer-events-none"}`}>
                <label className="block text-sm text-white">Start date</label>
                <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} className="block w-full mt-2 p-3 rounded-md border" />
                <label className="block mt-3 text-sm text-white">End date</label>
                <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} className="block w-full mt-2 p-3 rounded-md border" />
                <div className="mt-3 text-sm text-gray-600 text-white">Days: {days} | Nights: {nights}</div>

                <div className="mt-4 flex justify-between">
                  <button onClick={() => setStep(3)} disabled={!startDate || !endDate} className="px-6 py-2 rounded-md bg-amber-400">Next</button>
                </div>
              </div>

              {/* STEP 3+ */}
              <div className={`mt-6 ${step >= 3 ? "" : "opacity-60 pointer-events-none"}`}>

                {/* Hotels */}
                <div className="mt-4">
                  <label className="block text-sm text-white">Hotels:</label>
                  <select
                    value={selectedHotelId}
                    onChange={(e) => setSelectedHotelId(e.target.value)}
                    className="block w-full mt-2 p-3 rounded-md border"
                  >
                    <option value="">-- choose hotel --</option>
                    {hotels.map((h) => (
                      <option key={h.id} value={h.id}>
                        {h.name} — ₹{h.price_per_night}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Activities */}
                <div className="mt-4">
                  <label className="block text-sm text-white">Activities:</label>
                  <div className="mt-2 text-white">
                    {activities.map((a) => (
                      <label key={a.id} className="block mb-2">
                        <input type="checkbox" checked={selectedActivityIds.includes(String(a.id))} onChange={() => toggleActivity(String(a.id))} className="mr-2" />
                        {a.icon ? `${a.icon} ` : ""}{a.name} — ₹{a.price}
                      </label>
                    ))}
                  </div>
                </div>

                {/* Transport */}
                <div className="mt-4">
                  <label className="block text-sm text-white">Transport:</label>
                  <select value={selectedTransportId} onChange={(e) => setSelectedTransportId(e.target.value)} className="block w-full mt-2 p-3 rounded-md border">
                    <option value="">-- choose transport --</option>
                    {transports.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.type} — ₹{t.price_per_day}/day
                      </option>
                    ))}
                  </select>
                  <div className="mt-3">
                    <label className="mr-4 inline-flex items-center text-white"><input type="checkbox" checked={airportPickup} onChange={(e) => setAirportPickup(e.target.checked)} className="mr-2" /> Airport pickup</label>
                    <label className="inline-flex items-center ml-4 text-white"><input type="checkbox" checked={airportDrop} onChange={(e) => setAirportDrop(e.target.checked)} className="mr-2" /> Airport drop</label>
                    <div className="mt-2">
                      <input type="number" value={airportCharges} onChange={(e) => setAirportCharges(safeNumber(e.target.value, 0))} placeholder="Airport charges" className="p-2 rounded-md border w-40" />
                    </div>
                  </div>
                </div>

                {/* Occupancy & Meals */}
                <div className="mt-4 flex gap-4 items-end flex-wrap">
                  <div>
                    <label className="block text-sm text-white">Adults</label>
                    <input type="number" value={adults} onChange={(e) => setAdults(Math.max(0, safeNumber(e.target.value, 0)))} className="mt-2 p-2 rounded-md border w-28" />
                  </div>
                  <div>
                    <label className="block text-sm text-white">Children</label>
                    <input type="number" value={children} onChange={(e) => setChildren(Math.max(0, safeNumber(e.target.value, 0)))} className="mt-2 p-2 rounded-md border w-28" />
                  </div>

                  <div>
                    <label className="block text-sm text-white">Meal plan</label>
                    <select value={mealPlan} onChange={(e) => setMealPlan(e.target.value)} className="mt-2 p-2 rounded-md border">
                      <option value="CP">CP - Room + Breakfast</option>
                      <option value="MAP">MAP - Half Board</option>
                      <option value="AP">AP - All Meals</option>
                      <option value="AI">AI - All Inclusive</option>
                    </select>
                    <div className="mt-2">
                      <label className="text-sm text-white">Meal price per person / day    </label>
                      <input type="number" value={mealPricePerPersonPerDay} onChange={(e) => setMealPricePerPersonPerDay(safeNumber(e.target.value, 0))} className="mt-1 p-2 rounded-md border w-40" />
                    </div>
                  </div>
                </div>

                {/* Additional charges & notes */}
             

                <div className="mt-4">
                  <label className="block text-sm text-white">Notes</label>
                  <textarea value={notes} onChange={(e) => setNotes(e.target.value)} className="w-full mt-2 p-3 rounded-md border min-h-[80px]" />
                </div>

                {/* Summary */}
                <div className="mt-6 p-4 border rounded-md bg-gray-50">
                  <div>Hotel: ₹{hotelCost.toFixed(2)}</div>
                  <div>Meals: ₹{mealCost.toFixed(2)}</div>
                  <div>Transport: ₹{transportCost.toFixed(2)}</div>
                  <div>Activities: ₹{activityCost.toFixed(2)}</div>
                  <div>Additional: ₹{additionalCost.toFixed(2)}</div>
                  <hr className="my-3" />
                  <div><strong>Subtotal:</strong> ₹{subtotal.toFixed(2)}</div>
                  <div>Tax (5%): ₹{tax.toFixed(2)}</div>
                  <div className="text-lg font-bold">Total: ₹{grandTotal.toFixed(2)}</div>
                </div>

                {/* Actions */}
                <div className="mt-4 flex gap-3 justify-end">
                  <button onClick={generatePdf} disabled={loading} className="px-6 py-2 rounded-md bg-blue-600 text-white">{loading ? "Generating..." : "Generate PDF"}</button>
                  <button onClick={saveQuoteToDB} className="px-4 py-2 rounded-md bg-green-600 text-white">Save Quote</button>
                </div>

              </div>
            </div>

            {/* Right column: small preview */}
            <aside className="w-full md:w-80 mt-6 md:mt-0">
              <div className="p-4 rounded-lg border shadow-sm bg-white">
                <div className="text-sm text-gray-500">Client</div>
                <div className="text-lg font-semibold mt-1">Client Name</div>

                <div className="mt-4 text-sm text-gray-600">
                  <div>Days: {days} | Nights: {nights}</div>
                  <div>Adults: {adults} | Children: {children}</div>
                </div>

                <div className="mt-4 space-y-2 text-sm">
                  <div className="flex justify-between"><div>Hotel</div><div>₹{hotelCost.toFixed(2)}</div></div>
                  <div className="flex justify-between"><div>Meals</div><div>₹{mealCost.toFixed(2)}</div></div>
                  <div className="flex justify-between"><div>Transport</div><div>₹{transportCost.toFixed(2)}</div></div>
                </div>

                <hr className="my-3" />
                <div className="flex justify-between items-center">
                  <div className="text-sm">Total</div>
                  <div className="text-xl font-bold">₹{grandTotal.toFixed(2)}</div>
                </div>

                <div className="mt-4">
                  <button onClick={generatePdf} disabled={loading} className="w-full py-2 rounded-md bg-amber-400">{loading ? "Generating..." : "Export PDF"}</button>
                </div>
              </div>
            </aside>

          </div>
        </div>
      </div>
    </div>
   </div>
  );
}
