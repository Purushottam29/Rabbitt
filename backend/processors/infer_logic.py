# backend/processors/infer_logic.py
import re

DEAL_STAGE_RULES = {
    "initial": "Initial Contact",
    "intro": "Initial Contact",
    "qualify": "Qualified",
    "evaluation": "Qualified",
    "demo": "Demo Scheduled",
    "proposal": "Proposal Sent",
    "quote": "Proposal Sent",
    "pricing": "Proposal Sent",
    "contract": "Negotiation",
    "legal": "Negotiation",
    "finalizing": "Negotiation",
    "closed won": "Closed Won",
    "closed lost": "Closed Lost",
}

COMPETITOR_KEYWORDS = [
    "hubspot", "salesforce", "zoho",
    "microsoft dynamics", "pipedrive",
    "freshsales"
]

CURRENCY_SIGNS = {
    "$": "USD",
    "₹": "INR",
}


def infer_deal_stage(text: str) -> str | None:
    text = text.lower()
    for keyword, stage in DEAL_STAGE_RULES.items():
        if keyword in text:
            return stage
    return None


def infer_currency(value_text: str) -> str | None:
    for sign, code in CURRENCY_SIGNS.items():
        if sign in value_text:
            return code
    return None


def infer_competitors(text: str) -> str | None:
    detected = [c for c in COMPETITOR_KEYWORDS if c in text.lower()]
    return ", ".join(detected) if detected else None


def infer_decision_maker(text: str) -> bool | None:
    if "decision" in text.lower() or "final say" in text.lower():
        return True
    return None

