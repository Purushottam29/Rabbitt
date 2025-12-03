import json
import subprocess
import logging
from pathlib import Path
import time
import re

from processors.preprocess import preprocess_text

# ==========================================
# LOGGER CONFIG
# ==========================================
logging.basicConfig(
    level=logging.INFO,
    format="EXTRACT_LLM | %(levelname)s | %(message)s"
)
logger = logging.getLogger(__name__)


# ==========================================
# LOAD PROMPT TEMPLATE
# ==========================================
def load_prompt_template():
    """
    Loads the extractor prompt template safely.
    More resilient to weird working directories.
    """
    try:
        base_dir = Path(__file__).resolve().parents[1]
        prompt_path = base_dir / "prompts" / "extractor_prompt.txt"

        if not prompt_path.exists():
            raise FileNotFoundError(f"Prompt file not found at: {prompt_path}")

        with open(prompt_path, "r", encoding="utf-8") as f:
            return f.read()

    except Exception as e:
        logger.error(f"Failed to load prompt template: {e}")
        raise


# ==========================================
# OLLAMA RUNNER WITH RETRIES
# ==========================================
def call_ollama(prompt: str, model: str = "llama3.1:8b") -> str:
    """
    Calls Ollama model locally with retry logic.
    Returns raw string output.
    """

    max_retries = 3
    retry_delay = 2

    for attempt in range(1, max_retries + 1):
        process = None
        try:
            logger.info(f"Running LLM (attempt {attempt}/{max_retries})...")

            process = subprocess.Popen(
                ["ollama", "run", model],
                stdin=subprocess.PIPE,
                stdout=subprocess.PIPE,
                stderr=subprocess.PIPE,
                text=True
            )

            stdout, stderr = process.communicate(prompt, timeout=180)

            # Only log stderr *if* process actually failed
            if process.returncode != 0:
                if stderr:
                    logger.error(f"LLM Error: {stderr.strip()}")

            return stdout.strip() if stdout else ""

        except subprocess.TimeoutExpired:
            logger.error("LLM timeout. Retrying… Terminating runaway process.")
            if process:
                process.kill()

        except Exception as e:
            logger.error(f"Ollama run failed: {e}")

        time.sleep(retry_delay)

    logger.error("All LLM attempts failed. Returning empty JSON.")
    return "{}"


# ==========================================
# JSON RECOVERY — SAFER MODE
# ==========================================
def try_parse_json(raw_output: str):
    """
    Extract JSON even if the model wraps it in text.
    Uses regex to extract the biggest valid block.
    """

    # Try direct JSON
    try:
        return json.loads(raw_output)
    except Exception:
        pass

    # Regex: capture the largest JSON-looking block
    candidates = re.findall(r"\{(?:[^{}]|(?R))*\}", raw_output)
    candidates = sorted(candidates, key=len, reverse=True)

    for block in candidates:
        try:
            return json.loads(block)
        except Exception:
            continue

    logger.error("LLM returned invalid JSON. Using fallback structure.")
    return {
        "contact": {},
        "company": {},
        "deal": {}
    }


# ==========================================
# SCHEMA SAFETY NET
# ==========================================
def enforce_schema_safety(extracted: dict):
    """
    Ensures structure is always valid:
    {
        "contact": {},
        "company": {},
        "deal": {}
    }
    And also ensures each value is a dict.
    """

    safe = {
        "contact": {},
        "company": {},
        "deal": {}
    }

    for key in safe.keys():
        if key in extracted and isinstance(extracted[key], dict):
            safe[key] = extracted[key]

    return safe


# ==========================================
# MAIN PIPELINE
# ==========================================
def extract_from_summary(meeting_text: str):
    """
    Main end-to-end pipeline:
        1. Preprocess text
        2. Load prompt
        3. Build final prompt
        4. Call Ollama LLM
        5. Parse JSON
        6. Apply schema safety
    """

    logger.info("🚀 Extraction Pipeline Starting... let's cook")

    # Step 1 — Clean text
    try:
        cleaned = preprocess_text(meeting_text)
    except Exception as e:
        logger.error(f"preprocess_text crashed: {e} — using raw text instead.")
        cleaned = meeting_text

    logger.info(f"Cleaned input preview: {cleaned[:150]}...")

    # Step 2 — Load template
    base_prompt = load_prompt_template()

    # Step 3 — Insert meeting summary
    final_prompt = base_prompt.replace("{{MEETING_SUMMARY}}", cleaned)

    # Step 4 — Call LLM
    raw_output = call_ollama(final_prompt)
    logger.info(f"Raw LLM Output Preview: {raw_output[:150]}...")

    # Step 5 — JSON recovery
    extracted = try_parse_json(raw_output)

    # Step 6 — Safe schema
    extracted = enforce_schema_safety(extracted)

    logger.info("✅ Extraction Pipeline Completed Successfully")

    return extracted

