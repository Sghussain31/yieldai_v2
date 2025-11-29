import json
from fastapi import Header, Request
from typing import Optional

translations = {}

def load_translations():
    try:
        with open("locales/en.json", "r") as f:
            translations["en"] = json.load(f)
    except FileNotFoundError:
        translations["en"] = {}
        
    try:
        with open("locales/es.json", "r") as f:
            translations["es"] = json.load(f)
    except FileNotFoundError:
        translations["es"] = {}

load_translations()

def get_language(accept_language: Optional[str] = Header(None)) -> str:
    if accept_language:
        # Simple parsing, a more robust solution would be to use a library
        # that can parse the Accept-Language header properly.
        languages = [lang.split(';')[0] for lang in accept_language.split(',')]
        for lang in languages:
            if lang in translations:
                return lang
    return "en" # default language

def get_translation(key: str, lang: str):
    return translations.get(lang, {}).get(key, key)
