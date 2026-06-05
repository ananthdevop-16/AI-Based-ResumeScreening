import fitz  # PyMuPDF

# def extract_text_from_pdf(pdf_bytes):
#     doc = fitz.open(stream=pdf_bytes, filetype="pdf")
#     #doc = fitz.open(pdf_path)
#     text = ""
#     for page in doc:
#         text += page.get_text()
#     return text

def extract_text_from_pdf(pdf_bytes):
    doc = fitz.open(stream=pdf_bytes, filetype="pdf")
    text = "".join([page.get_text() for page in doc])
    doc.close()
    return text

#(project) E:\py\project\src>uvicorn main:app --reload