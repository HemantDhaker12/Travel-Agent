from pydantic import BaseModel
from typing import List, Optional

# ---------------- Hotels --------------------

class ExtraBed(BaseModel):
    type: str  # "child", "adult"
    price: float

class Hotel(BaseModel):
    name: str
    room_type: str
    price_per_night: float
    meal_plan: str  # CP/EP/AP/AI
    extra_beds: Optional[List[ExtraBed]] = []
    tax_percent: float = 0.0

# ---------------- Activities ----------------

class Activity(BaseModel):
    name: str
    price: float
    private: bool = False
    ticket_included: bool = True

# ---------------- Transport -----------------

class Transport(BaseModel):
    type: str  # Sedan, SUV, Van
    price_per_day: float
    airport_pickup: bool = False
    airport_drop: bool = False
    airport_charges: float = 0.0

# ---------------- Meals --------------------

class MealPlan(BaseModel):
    breakfast: bool
    lunch: bool
    dinner: bool
    price_per_person_per_day: float

# ---------------- Additional Charges --------

class AdditionalCharges(BaseModel):
    visa_fee: float = 0.0
    insurance: float = 0.0
    guide_fee: float = 0.0
    weekend_surcharge: float = 0.0
    festive_surcharge: float = 0.0

# ---------------- Main User Input -----------

class QuotationRequest(BaseModel):
    destination: str
    days: int
    nights: int
    adults: int
    children: int

    hotel: Hotel
    transport: Transport
    meals: MealPlan
    activities: List[Activity]

    additional: Optional[AdditionalCharges] = AdditionalCharges()
    notes: Optional[str] = ""
