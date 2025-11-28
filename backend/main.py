from fastapi import FastAPI, Response
from fastapi.responses import FileResponse
from fastapi.middleware.cors import CORSMiddleware
from models import QuotationRequest
from pricing import calculate_total
from pdf_builder import create_pdf
from html_to_pdf import generate_pdf as html_pdf_generator
from db import db
from routes.public import router as public_router
from bson import ObjectId
import uuid
import os
import requests


app = FastAPI()

# ----------------- CORS ------------------
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(public_router)


# ----------------------------------------
# Helper: Convert MongoDB IDs to string
# ----------------------------------------
def convert_id(doc):
    doc["id"] = str(doc["_id"])
    del doc["_id"]
    return doc


# ----------------------------------------
# 1️⃣ Get All Destinations
# ----------------------------------------
@app.get("/destinations")
async def get_destinations():
    data = await db.destinations.find().to_list(None)
    clean = [convert_id(d) for d in data]
    return clean


# ----------------------------------------
# 2️⃣ Get Destination + Hotels + Activities + Transports
# ----------------------------------------
@app.get("/destinations/{dest_id}/full")
async def get_destination_full(dest_id: str):
    try:
        dest = await db.destinations.find_one({"_id": ObjectId(dest_id)})
        if not dest:
            return {"error": "Destination not found"}

        hotels = await db.hotels.find({"destination_id": dest_id}).to_list(None)
        activities = await db.activities.find({"destination_id": dest_id}).to_list(None)
        transports = await db.transports.find({"destination_id": dest_id}).to_list(None)

        def fix_id(item):
            item["id"] = str(item["_id"])
            del item["_id"]
            return item

        return {
            "destination": {
                "id": str(dest["_id"]),
                "name": dest["name"],
                "description": dest["description"],
                "image": dest["image"],
            },
            "hotels": [fix_id(h) for h in hotels],
            "activities": [fix_id(a) for a in activities],
            "transports": [fix_id(t) for t in transports],
        }

    except Exception as e:
        return {"error": str(e)}


# ------------- OPTIONS (CORS Preflight) ----------
@app.options("/{rest_of_path:path}")
def preflight_handler(rest_of_path: str):
    return Response(status_code=200)


# ----------------- BASIC PDF ------------------
@app.post("/generate-basic-pdf")
def generate_basic_pdf(req: QuotationRequest):
    data = req.dict()
    pricing = calculate_total(data)

    file_name = create_pdf(data, pricing)
    return FileResponse(
        file_name,
        media_type="application/pdf",
        filename="quotation_basic.pdf"
    )


# ----------------- PROFESSIONAL PDF ------------------
@app.post("/generate-professional-pdf")
def generate_professional_pdf(req: QuotationRequest):
    data = req.dict()
    pricing = calculate_total(data)

    file_path = html_pdf_generator(data, pricing)

    return FileResponse(
        file_path,
        media_type="application/pdf",
        filename="Travel_Quotation.pdf"
    )


# --------------- Test DB --------------------
@app.get("/test-db")
async def test_db():
    collections = await db.list_collection_names()
    return {"connected": True, "collections": collections}

@app.get("/saved-quotes")
async def get_saved_quotes():
    data = await db.saved_quotes.find().to_list(None)
    for d in data:
        d["id"] = str(d["_id"])
        del d["_id"]
    return data

@app.post("/save-quote")
async def save_quote(data: dict):
    result = await db.saved_quotes.insert_one(data)
    return {"success": True, "id": str(result.inserted_id)}


# --------------------------------------------
# 3️⃣ Generate PDF AND Save to Disk
# --------------------------------------------
@app.post("/generate-and-save")
async def generate_and_save(req: QuotationRequest):
    data = req.dict()
    pricing = calculate_total(data)

    # generate pdf
    pdf_temp_path = html_pdf_generator(data, pricing)

    # Create quotes folder if not exists
    os.makedirs("static/quotes", exist_ok=True)

    # final file path
    filename = f"quote_{uuid.uuid4().hex}.pdf"
    final_path = f"static/quotes/{filename}"

    # move file
    os.replace(pdf_temp_path, final_path)

    pdf_url = f"http://localhost:8000/{final_path}"

    return {
        "success": True,
        "pdf_url": pdf_url,
        "file_name": filename
    }


# --------------------------------------------
# 4️⃣ Send WhatsApp / Email via Make.com
# --------------------------------------------
MAKE_WEBHOOK = "https://hook.eu2.make.com/n8ld55rvnntm3r9l844twd8z7o3qq3jr"

@app.post("/send-make")
async def send_make(payload: dict):
    try:
        response = requests.post(MAKE_WEBHOOK, json=payload)
        return {
            "success": True,
            "response": response.text
        }
    except Exception as e:
        return {"success": False, "error": str(e)}
