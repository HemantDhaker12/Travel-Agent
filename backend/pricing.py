def calculate_hotel_cost(hotel, nights, adults, children):
    base = hotel["price_per_night"] * nights

    # Extra beds cost
    extra_bed_cost = 0
    for bed in hotel.get("extra_beds", []):
        extra_bed_cost += bed["price"] * nights

    subtotal = base + extra_bed_cost
    tax = subtotal * (hotel["tax_percent"] / 100)

    return subtotal + tax


def calculate_meal_cost(meals, adults, children, days):
    cost_per_day = meals["price_per_person_per_day"] * (adults + children)
    return cost_per_day * days


def calculate_transport_cost(transport, days):
    base = transport["price_per_day"] * days

    airport = 0
    if transport["airport_pickup"] or transport["airport_drop"]:
        airport = transport["airport_charges"]

    return base + airport


def calculate_activity_cost(activities, adults, children):
    total_people = adults + children
    total = 0
    for a in activities:
        total += a["price"] * total_people
    return total


def calculate_additional(additional):
    total = (
        additional.get("visa_fee", 0) +
        additional.get("insurance", 0) +
        additional.get("guide_fee", 0) +
        additional.get("weekend_surcharge", 0) +
        additional.get("festive_surcharge", 0)
    )
    return total


def calculate_total(data):
    hotel = calculate_hotel_cost(
        data["hotel"], 
        data["nights"], 
        data["adults"], 
        data["children"]
    )

    meals = calculate_meal_cost(
        data["meals"],
        data["adults"],
        data["children"],
        data["days"]
    )

    transport = calculate_transport_cost(
        data["transport"], 
        data["days"]
    )

    activities = calculate_activity_cost(
        data["activities"], 
        data["adults"], 
        data["children"]
    )

    additional = calculate_additional(data["additional"])

    subtotal = hotel + meals + transport + activities + additional
    tax = subtotal * 0.05
    grand_total = subtotal + tax

    return {
        "hotel_cost": hotel,
        "meal_cost": meals,
        "transport_cost": transport,
        "activity_cost": activities,
        "additional_cost": additional,
        "subtotal": subtotal,
        "tax": tax,
        "grand_total": grand_total
    }
