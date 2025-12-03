import re
import unicodedata
from datetime import datetime

SHORTHAND_MAP = {
    "bdgt": "budget",
    "mgr": "manager",
    "dir": "director",
    "mtg": "meeting",
    "tomo": "tomorrow",
    "asap": "as soon as possible",
    "dept": "department",
}

DAY_MAP = {
    "mon": "Monday",
    "tue": "Tuesday",
    "wed": "Wednesday",
    "thu": "Thursday",
    "fri": "Friday",
    "sat": "Saturday",
    "sun": "Sunday",
}

def remove_emojis(text):
    return text.encode("ascii", "ignore").decode("ascii")

def normalize_whitespace(text):
    return re.sub(r"\s+", " ", text).strip()

def expand_shorthand(text):
    for short, full in SHORTHAND_MAP.items():
        text = re.sub(rf"\b{short}\b", full, text, flags=re.IGNORECASE)
    return text

def normalize_days(text):
    for short, full in DAY_MAP.items():
        text = re.sub(rf"\b{short}\b", full, text, flags=re.IGNORECASE)
    return text

def normalize_currency(text):
    # Convert "30k" -> "30000"
    def replace_k(match):
        num = match.group(1)
        return str(int(float(num) * 1000))

    text = re.sub(r"\b(\d+(?:\.\d+)?)k\b", replace_k, text, flags=re.IGNORECASE)

    # Remove trailing currency symbol: "30000$" -> "$30000"
    text = re.sub(r"(\d+)\$", r"$\1", text)

    return text

def normalize_unicode(text):
    return unicodedata.normalize("NFKD", text)

def preprocess_text(raw_text: str) -> str:
    """
    Production-grade preprocessing pipeline.
    Cleans meeting summaries before LLM extraction.
    """

    text = raw_text

    # 1. Normalize Unicode
    text = normalize_unicode(text)

    # 2. Remove emojis
    text = remove_emojis(text)

    # 3. Expand shorthand
    text = expand_shorthand(text)

    # 4. Normalize weekdays & dates
    text = normalize_days(text)

    # 5. Normalize currency expressions
    text = normalize_currency(text)

    # 6. Normalize spacing
    text = normalize_whitespace(text)

    return text

