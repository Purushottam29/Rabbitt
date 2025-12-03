# tests/test_extract_pipeline.py
import pytest
from backend.processors.preprocess import preprocess_text
from backend.processors.extract_llm import extract_from_summary
from backend.processors.validate_json import validate_output

SAMPLE_MEETING = (
    "Had a call with Sarah Johnson, Marketing Director at GrowthTech. "
    "They need marketing automation for 50-person team. Budget: $30K annually. "
    "Evaluating HubSpot vs us. Next: Demo scheduled for Friday."
)

def test_preprocess_not_empty():
    cleaned = preprocess_text(SAMPLE_MEETING)
    assert cleaned and isinstance(cleaned, str)

@pytest.mark.skip(reason="Depends on local Ollama model; run manually in dev")
def test_full_extraction_pipeline():
    extracted = extract_from_summary(SAMPLE_MEETING)
    validated = validate_output(extracted)
    assert "contact" in validated
    assert "company" in validated
    assert "deal" in validated

