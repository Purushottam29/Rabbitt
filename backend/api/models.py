# backend/api/models.py
from pydantic import BaseModel
from typing import Optional, Dict


class ExtractRequest(BaseModel):
    text: Optional[str] = None


class ExtractResponse(BaseModel):
    success: bool
    extracted: Optional[Dict] = None
    error: Optional[str] = None


class CRMCreateResponse(BaseModel):
    success: bool
    contact: Optional[Dict] = None
    company: Optional[Dict] = None
    deal: Optional[Dict] = None
    error: Optional[str] = None

