from fastapi import APIRouter
from db import db
from utils import serialize_doc, serialize_list


router = APIRouter()


@router.get("/destinations")
async def get_destinations():
    data = await db.destinations.find().to_list(length=None)
    return serialize_list(data)


@router.get("/destinations/{dest_id}")
async def get_destination(dest_id: str):
    doc = await db.destinations.find_one({"_id": ObjectId(dest_id)})
    return serialize_doc(doc)


@router.get("/destinations/{dest_id}/hotels")
async def get_hotels(dest_id: str):
    hotels = await db.hotels.find({"destination_id": dest_id}).to_list(length=None)
    return serialize_list(hotels)


@router.get("/destinations/{dest_id}/activities")
async def get_activities(dest_id: str):
    activities = await db.activities.find({"destination_id": dest_id}).to_list(length=None)
    return serialize_list(activities)


@router.get("/destinations/{dest_id}/transports")
async def get_transports(dest_id: str):
    transports = await db.transports.find({"destination_id": dest_id}).to_list(length=None)
    return serialize_list(transports)
