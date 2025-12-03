# backend/processors/validate_json.py
import json
from pathlib import Path

# Load schema once
SCHEMA_PATH = Path(__file__).parent.parent / "schemas" / "crm_schema.json"

with open(SCHEMA_PATH, "r") as f:
    CRM_SCHEMA = json.load(f)


def enforce_schema(data: dict) -> dict:
    """
    Ensures LLM output fully matches schema,
    fills missing fields with null,
    removes unknown fields,
    and enforces correct structure.
    """

    safe_output = {}

    for section, fields in CRM_SCHEMA.items():
        safe_output[section] = {}
        section_data = data.get(section, {}) or {}

        for field, default in fields.items():
            value = section_data.get(field, None)
            safe_output[section][field] = value

    return safe_output


def validate_types(data: dict) -> dict:
    """
    Ensures all fields follow correct types.
    (Mostly strings or null, booleans allowed)
    """
    for section, fields in data.items():
        for key, value in fields.items():
            if isinstance(value, (int, float)):
                data[section][key] = str(value)
            if value is None:
                continue
            if isinstance(value, bool):
                continue
            if not isinstance(value, str):
                data[section][key] = str(value)

    return data


def validate_output(extracted: dict) -> dict:
    """
    Full validation pipeline.
    """
    structured = enforce_schema(extracted)
    typed = validate_types(structured)
    return typed

