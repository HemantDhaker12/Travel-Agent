from pydantic import BaseModel, Field
from typing import Optional
from bson import ObjectId
from pydantic import GetCoreSchemaHandler
from pydantic_core import core_schema

# helper to convert ObjectId
class PyObjectId(ObjectId):
    @classmethod
    def __get_pydantic_core_schema__(cls, source_type, handler: GetCoreSchemaHandler):
        return core_schema.no_info_plain_validator_function(
            cls.validate
        )

    @classmethod
    def validate(cls, v):
        if isinstance(v, ObjectId):
            return v
        if not ObjectId.is_valid(v):
            raise ValueError("Invalid ObjectId")
        return ObjectId(v)
# ---------------- DESTINATION ----------------
class DestinationDB(BaseModel):
    name: str
    image: str
    description: str

    class Config:
        populate_by_name = True
        arbitrary_types_allowed = True
        json_encoders = {ObjectId: str}

# ---------------- HOTEL ----------------
class HotelDB(BaseModel):
    destination_id: str
    name: str
    price_per_night: float
    images: list
    description: str

    class Config:
        populate_by_name = True
        arbitrary_types_allowed = True
        json_encoders = {ObjectId: str}

# ---------------- ACTIVITY ----------------
class ActivityDB(BaseModel):
    destination_id: str
    name: str
    price: float
    icon: str

    class Config:
        populate_by_name = True
        arbitrary_types_allowed = True
        json_encoders = {ObjectId: str}

# ---------------- TRANSPORT ----------------
class TransportDB(BaseModel):
    destination_id: str
    type: str
    price_per_day: float

    class Config:
        populate_by_name = True
        arbitrary_types_allowed = True
        json_encoders = {ObjectId: str}
