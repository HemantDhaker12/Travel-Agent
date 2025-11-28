import pdfkit
from jinja2 import Environment, FileSystemLoader

path_to_wkhtmltopdf = r"C:/Program Files/wkhtmltopdf/bin/wkhtmltopdf.exe"

config = pdfkit.configuration(wkhtmltopdf=path_to_wkhtmltopdf)

env = Environment(loader=FileSystemLoader("templates"))

def generate_pdf(data, pricing, output="quotation.pdf"):
    template = env.get_template("quotation.html")
    html_content = template.render(data=data, pricing=pricing)

    pdfkit.from_string(html_content, output, configuration=config)

    return output
