# backend/main.py
from fastapi import FastAPI, UploadFile, File, Form
from fastapi.responses import JSONResponse
from api.models import ExtractResponse, CRMCreateResponse
from processors.extract_llm import extract_from_summary
from processors.preprocess import preprocess_text
from processors.validate_json import validate_output
from processors.infer_logic import (
    infer_deal_stage,
    infer_currency,
    infer_competitors,
    infer_decision_maker,
)
from api.crm_client import CRMClient

import tempfile
from pathlib import Path
from docx import Document
import fitz

from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="CRM Data Automation Backend")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


def extract_text_from_file(upload: UploadFile):
    suffix = upload.filename.lower().split(".")[-1]
    tmp = Path(tempfile.mkstemp()[1])

    with open(tmp, "wb") as f:
        f.write(upload.file.read())

    if suffix == "pdf":
        doc = fitz.open(tmp)
        text = "\n".join(page.get_text() for page in doc)
        doc.close()
        return text

    if suffix == "docx":
        doc = Document(tmp)
        return "\n".join(p.text for p in doc.paragraphs)

    if suffix == "txt":
        return tmp.read_text(errors="ignore")

    raise ValueError("Unsupported file type")


# -------------------------------
# EXTRACT ENDPOINT
# -------------------------------
@app.post("/extract", response_model=ExtractResponse)
async def extract_route(
    text: str = Form(None),
    file: UploadFile = File(None)
):
    try:
        if not text and not file:
            return ExtractResponse(success=False, error="No input provided")

        # Load text
        if file:
            raw_text = extract_text_from_file(file)
        else:
            raw_text = text

        cleaned = preprocess_text(raw_text)
        extracted = extract_from_summary(cleaned)

        # Inference rules
        combined_text = raw_text.lower()

        # Inject infer logic output
        stage = infer_deal_stage(combined_text)
        competitors = infer_competitors(combined_text)

        if stage:
            extracted["deal"]["stage"] = stage
        if competitors:
            extracted["deal"]["competitors"] = competitors

        # Final schema validation
        extracted = validate_output(extracted)

        return ExtractResponse(success=True, extracted=extracted)

    except Exception as e:
        return ExtractResponse(success=False, error=str(e))


# -------------------------------
# PUSH TO CRM ENDPOINT
# -------------------------------
@app.post("/push_to_crm", response_model=CRMCreateResponse)
async def push_to_crm(payload: dict):
    try:
        client = CRMClient(
            base_url="https://fake-crm.com/api",
            api_key="FAKE_KEY_123"
        )

        contact = client.create_contact(payload["contact"])
        company = client.create_company(payload["company"])
        deal = client.create_deal(payload["deal"])

        return CRMCreateResponse(
            success=True,
            contact=contact,
            company=company,
            deal=deal
        )

    except Exception as e:
        return CRMCreateResponse(success=False, error=str(e))

