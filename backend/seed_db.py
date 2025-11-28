import asyncio
from db import db
from models_db import DestinationDB, HotelDB, ActivityDB, TransportDB

# CLEANED DATA (NO numeric ids)
destinations_data = [
    {
        "name": "Mumbai",
        "image": "/img/mumbai.png",
        "description": "Financial capital of India known for nightlife, beaches, and Bollywood.",

        "hotels": [
            {"name": "Taj Mahal Palace", "price_per_night": 15000, "images": ["/img"], "description": "Luxury heritage hotel overlooking the Gateway of India."},
            {"name": "Trident Nariman Point", "price_per_night": 9000, "images": ["/img"], "description": "Iconic sea-facing hotel located in South Mumbai."},
            {"name": "Novotel Juhu Beach", "price_per_night": 8500, "images": ["/img"], "description": "Beachfront hotel with sea views and great dining options."}
        ],

        "activities": [
            {"name": "Marine Drive Night Tour", "price": 1200, "icon": "🌃"},
            {"name": "Gateway of India Boat Ride", "price": 800, "icon": "⛵"},
            {"name": "Film City Tour", "price": 1500, "icon": "🎬"}
        ],

        "transports": [
            {"type": "Sedan", "price_per_day": 2500},
            {"type": "SUV", "price_per_day": 3500},
            {"type": "Tempo Traveller", "price_per_day": 5500}
        ]
    },

    {
        "name": "Jaipur",
        "image": "/img/jaipur.png",
        "description": "The Pink City famous for palaces, forts, and royal architecture.",

        "hotels": [
            {"name": "Rambagh Palace", "price_per_night": 18000, "images": ["/img"], "description": "Historic luxury palace hotel once home to Jaipur royalty."},
            {"name": "Hilton Jaipur", "price_per_night": 7500, "images": ["/img"], "description": "Modern luxury stay in the heart of Jaipur."},
            {"name": "Holiday Inn Jaipur", "price_per_night": 6000, "images": ["/img"], "description": "Comfortable hotel with rooftop pool and great food."}
        ],

        "activities": [
            {"name": "Amber Fort Visit", "price": 1000, "icon": "🏰"},
            {"name": "City Palace Tour", "price": 900, "icon": "👑"},
            {"name": "Hawa Mahal Photography", "price": 700, "icon": "📸"}
        ],

        "transports": [
            {"type": "Sedan", "price_per_day": 2200},
            {"type": "SUV", "price_per_day": 3200},
            {"type": "Innova Crysta", "price_per_day": 4500}
        ]
    },

    {
        "name": "Delhi",
        "image": "/img/delhi.png",
        "description": "Capital city of India — rich in monuments, culture, and cuisine.",

        "hotels": [
            {"name": "The Leela Palace", "price_per_night": 20000, "images": ["/img"], "description": "Ultra-luxury hotel with royal architecture and world-class dining."},
            {"name": "Taj Palace", "price_per_night": 12000, "images": ["/img"], "description": "Premium hotel popular among diplomats and VIP guests."},
            {"name": "Radisson Blu", "price_per_night": 8000, "images": ["/img"], "description": "Comfortable hotel near the airport with great amenities."}
        ],

        "activities": [
            {"name": "India Gate & Rajpath Tour", "price": 800, "icon": "🛕"},
            {"name": "Qutub Minar Visit", "price": 1000, "icon": "🕌"},
            {"name": "Red Fort Guided Tour", "price": 1200, "icon": "🏯"}
        ],

        "transports": [
            {"type": "Sedan", "price_per_day": 2400},
            {"type": "SUV", "price_per_day": 3500},
            {"type": "Traveller 12-seater", "price_per_day": 6000}
        ]
    }
]


async def seed():
    await db.drop_collection("destinations")
    await db.drop_collection("hotels")
    await db.drop_collection("activities")
    await db.drop_collection("transports")

    for d in destinations_data:

        # Insert destination
        dest = DestinationDB(
            name=d["name"],
            image=d["image"],
            description=d["description"]
        )
        dest_result = await db.destinations.insert_one(dest.model_dump(by_alias=True))
        dest_id = str(dest_result.inserted_id)

        # Insert hotels
        for h in d["hotels"]:
            hotel = HotelDB(destination_id=dest_id, **h)
            await db.hotels.insert_one(hotel.model_dump(by_alias=True))

       # Insert activities
        for a in d["activities"]:
            act = ActivityDB(destination_id=dest_id, **a)
            await db.activities.insert_one(act.model_dump(by_alias=True))
        # Insert transports
        for t in d["transports"]:
            tr = TransportDB(destination_id=dest_id, **t)
            await db.transports.insert_one(tr.model_dump(by_alias=True))

    print("Database seeded successfully!")


if __name__ == "__main__":
    asyncio.run(seed())
