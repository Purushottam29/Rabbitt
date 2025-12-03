import json
import subprocess
import logging
import requests
from pathlib import Path

from processors.preprocess import preprocess_text

# -----------------------------
# LOGGER SETUP
# -----------------------------
logging.basicConfig(
    level=logging.INFO,
    format="EXTRACT_LLM | %(levelname)s | %(message)s",
    handlers=[
        logging.FileHandler("backend.log"),
        logging.StreamHandler()
    ]
)
logger = logging.getLogger(__name__)

# -----------------------------
# LOAD PROMPT TEMPLATE
# -----------------------------
def load_prompt_template():
    prompt_path = Path(__file__).parent.parent / "prompts" / "extractor_prompt.txt"

    if not prompt_path.exists():
        raise FileNotFoundError(f"Prompt file not found at: {prompt_path}")

    with open(prompt_path, "r", encoding="utf-8") as f:
        return f.read()


# -----------------------------
# LLM EXECUTION (OLLAMA API)
# -----------------------------
def call_ollama(prompt: str) -> str:
    """
    Calls the local Llama3.1:8b model using Ollama API.
    Returns the raw output string.
    """

    try:
        response = requests.post(
            "http://localhost:11434/api/generate",
            json={
                "model": "llama3.1:8b",
                "prompt": prompt,
                "stream": False
            },
            timeout=120
        )
        response.raise_for_status()
        return response.json().get("response", "")

    except Exception as e:
        logger.exception(f"LLM call failed: {e}")
        return "{}"


# -----------------------------
# JSON RECOVERY UTILITIES
# -----------------------------
def try_parse_json(raw_output: str):
    """
    Attempts safe JSON parsing.
    Recovers JSON even if LLM outputs extra text.
    """

    # 1. First try direct parsing
    try:
        return json.loads(raw_output)
    except:
        pass

    # 2. Try extracting JSON substring
    try:
        start = raw_output.find("{")
        end = raw_output.rfind("}") + 1

        if start != -1 and end != -1:
            cleaned = raw_output[start:end]
            return json.loads(cleaned)
    except:
        pass

    logger.error("Failed to parse JSON from LLM output.")
    return {
        "contact": {},
        "company": {},
        "deal": {}
    }


# -----------------------------
# MAIN EXTRACTION FUNCTION
# -----------------------------
def extract_from_summary(meeting_text: str):
    """
    Full pipeline:
    1. Preprocess input
    2. Insert into prompt
    3. LLM extraction (Ollama)
    4. JSON correction & validation
    """

    logger.info("Starting extraction pipeline...")

    # STEP 1 — CLEAN INPUT
    cleaned_text = preprocess_text(meeting_text)
    logger.info(f"Preprocessed text: {cleaned_text[:150]}...")

    # STEP 2 — LOAD PROMPT TEMPLATE
    try:
        base_prompt = load_prompt_template()
    except Exception as e:
        logger.exception("Prompt loading failed.")
        raise e

    # STEP 3 — BUILD FINAL PROMPT
    final_prompt = base_prompt.replace("{{MEETING_SUMMARY}}", cleaned_text)

    # STEP 4 — CALL LLM
    raw_output = call_ollama(final_prompt)
    logger.info(f"Raw LLM Output: {raw_output[:150]}...")

    # STEP 5 — PARSE JSON SAFELY
    extracted = try_parse_json(raw_output)

    # STEP 6 — FINAL STRUCTURE SAFETY
    extracted = enforce_schema_safety(extracted)

    logger.info("Extraction pipeline completed successfully.")
    return extracted


# -----------------------------
# SCHEMA SAFETY ENFORCER
# -----------------------------
def enforce_schema_safety(extracted: dict):
    """
    Ensures the returned structure ALWAYS has the 3 main sections
    and no missing sub-keys crash your app.
    """

    safe_output = {
        "contact": {},
        "company": {},
        "deal": {}
    }

    for section in safe_output.keys():
        if section not in extracted or not isinstance(extracted[section], dict):
            safe_output[section] = {}
            continue

        safe_output[section] = extracted[section]

    return safe_output

