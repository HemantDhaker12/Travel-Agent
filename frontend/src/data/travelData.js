// src/data/travelData.js
import img1 from "../assets/img/img1.jpg";
import img2 from "../assets/img/img2.jpg";
import img3 from "../assets/img/img3.jpg";
import img4 from "../assets/img/img4.jpg";
import img5 from "../assets/img/img5.jpg";
import img6 from "../assets/img/img6.jpg";
import img7 from "../assets/img/img7.jpg";
import img8 from "../assets/img/img8.jpg";
import img9 from "../assets/img/img9.jpg";

// Fallback placeholder image (your uploaded image)
const fallbackImg =
  "C:UsershpOneDriveDesktopcodingAgents\travelagent\frontendsrcassetsimgimg1.jpg";
const fallbackImg2 =
  "C:UsershpOneDriveDesktopcodingAgents\travelagent\frontendsrcassetsimgimg2.jpg";
export const destinations = [
  {
    id: 1,
    name: "Mumbai",
    image: fallbackImg,
    description:
      "Financial capital of India known for nightlife, beaches, and Bollywood.",
    hotels: [
      {
        id: 101,
        name: "Taj Mahal Palace",
        price_per_night: 15000,
        images: [img1],
        description: "Luxury heritage hotel overlooking the Gateway of India.",
      },
      {
        id: 102,
        name: "Trident Nariman Point",
        price_per_night: 9000,
        images: [img2],
        description: "Iconic sea-facing hotel located in South Mumbai.",
      },
      {
        id: 103,
        name: "Novotel Juhu Beach",
        price_per_night: 8500,
        images: [img3],
        description:
          "Beachfront hotel with sea views and great dining options.",
      },
    ],
    activities: [
      { id: 201, name: "Marine Drive Night Tour", price: 1200, icon: "🌃" },
      { id: 202, name: "Gateway of India Boat Ride", price: 800, icon: "⛵" },
      { id: 203, name: "Film City Tour", price: 1500, icon: "🎬" },
    ],
    transports: [
      { id: 301, type: "Sedan", price_per_day: 2500 },
      { id: 302, type: "SUV", price_per_day: 3500 },
      { id: 303, type: "Tempo Traveller", price_per_day: 5500 },
    ],
  },

  {
    id: 2,
    name: "Jaipur",
    image: fallbackImg,
    description:
      "The Pink City famous for palaces, forts, and royal architecture.",
    hotels: [
      {
        id: 104,
        name: "Rambagh Palace",
        price_per_night: 18000,
        images: [img4],
        description:
          "Historic luxury palace hotel once home to Jaipur royalty.",
      },
      {
        id: 105,
        name: "Hilton Jaipur",
        price_per_night: 7500,
        images: [img5],
        description: "Modern luxury stay in the heart of Jaipur.",
      },
      {
        id: 106,
        name: "Holiday Inn Jaipur",
        price_per_night: 6000,
        images: [img6],
        description: "Comfortable hotel with rooftop pool and great food.",
      },
    ],
    activities: [
      { id: 204, name: "Amber Fort Visit", price: 1000, icon: "🏰" },
      { id: 205, name: "City Palace Tour", price: 900, icon: "👑" },
      { id: 206, name: "Hawa Mahal Photography", price: 700, icon: "📸" },
    ],
    transports: [
      { id: 304, type: "Sedan", price_per_day: 2200 },
      { id: 305, type: "SUV", price_per_day: 3200 },
      { id: 306, type: "Innova Crysta", price_per_day: 4500 },
    ],
  },

  {
    id: 3,
    name: "Delhi",
    image: fallbackImg,
    description:
      "Capital city of India — rich in monuments, culture, and cuisine.",
    hotels: [
      {
        id: 107,
        name: "The Leela Palace",
        price_per_night: 20000,
        images: [img7],
        description:
          "Ultra-luxury hotel with royal architecture and world-class dining.",
      },
      {
        id: 108,
        name: "Taj Palace",
        price_per_night: 12000,
        images: [img8],
        description: "Premium hotel popular among diplomats and VIP guests.",
      },
      {
        id: 109,
        name: "Radisson Blu",
        price_per_night: 8000,
        images: [img9],
        description: "Comfortable hotel near the airport with great amenities.",
      },
    ],
    activities: [
      { id: 207, name: "India Gate & Rajpath Tour", price: 800, icon: "🛕" },
      { id: 208, name: "Qutub Minar Visit", price: 1000, icon: "🕌" },
      { id: 209, name: "Red Fort Guided Tour", price: 1200, icon: "🏯" },
    ],
    transports: [
      { id: 307, type: "Sedan", price_per_day: 2400 },
      { id: 308, type: "SUV", price_per_day: 3500 },
      { id: 309, type: "Traveller 12-seater", price_per_day: 6000 },
    ],
  },
];
