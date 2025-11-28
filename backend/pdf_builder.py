from reportlab.lib.pagesizes import letter
from reportlab.pdfgen import canvas

def create_pdf(data, pricing, filename="quotation.pdf"):
    c = canvas.Canvas(filename, pagesize=letter)
    width, height = letter

    y = height - 50
    c.setFont("Helvetica-Bold", 16)
    c.drawString(50, y, "Travel Quotation")
    y -= 40

    c.setFont("Helvetica-Bold", 12)
    c.drawString(50, y, "Customer Requirements:")
    y -= 20

    c.setFont("Helvetica", 11)
    for key, value in data.items():
        if key in ["hotel", "transport", "meals", "activities", "additional"]:
            continue  # Skip nested details (we add them separately)
        c.drawString(60, y, f"{key}: {value}")
        y -= 15

    y -= 10
    c.setFont("Helvetica-Bold", 12)
    c.drawString(50, y, "Hotel Details:")
    y -= 20
    hotel = data["hotel"]
    for key, value in hotel.items():
        c.drawString(60, y, f"{key}: {value}")
        y -= 15

    y -= 10
    c.setFont("Helvetica-Bold", 12)
    c.drawString(50, y, "Transport Details:")
    y -= 20
    transport = data["transport"]
    for key, value in transport.items():
        c.drawString(60, y, f"{key}: {value}")
        y -= 15

    y -= 10
    c.setFont("Helvetica-Bold", 12)
    c.drawString(50, y, "Activity Details:")
    y -= 20
    for act in data["activities"]:
        c.drawString(60, y, f"{act['name']} - ${act['price']}")
        y -= 15

    y -= 10
    c.setFont("Helvetica-Bold", 12)
    c.drawString(50, y, "Additional Charges:")
    y -= 20
    for key, value in data["additional"].items():
        c.drawString(60, y, f"{key}: {value}")
        y -= 15

    y -= 20
    c.setFont("Helvetica-Bold", 12)
    c.drawString(50, y, "Pricing Summary:")
    y -= 20

    c.setFont("Helvetica", 11)
    for key, value in pricing.items():
        c.drawString(60, y, f"{key}: {value}")
        y -= 15

    c.save()
    return filename
