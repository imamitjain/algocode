#!/usr/bin/env python3
"""Build a single, fully offline standalone docs/index.html from modular sources."""

import json
from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parent.parent
DOCS = ROOT / "docs"
TEMPLATE = ROOT / "scripts" / "template.html"
OUT = DOCS / "index.html"

LANGUAGES = ["java", "golang", "cpp", "python3", "rust"]
CSS_FILES = [
    DOCS / "css" / "base.css",
    DOCS / "css" / "cards.css",
    DOCS / "css" / "severity.css",
]
HLJS_DARK_CSS = DOCS / "vendor" / "hljs" / "github-dark.min.css"
HLJS_LIGHT_CSS = DOCS / "vendor" / "hljs" / "github.min.css"
HLJS_JS = DOCS / "vendor" / "hljs" / "highlight.min.js"
APP_JS = DOCS / "js" / "app.js"


def escape_inline_script(js: str) -> str:
    return re.sub(r"</(script)", r"<\/\1", js, flags=re.IGNORECASE)


def escape_inline_style(css: str) -> str:
    return re.sub(r"</(style)", r"<\/\1", css, flags=re.IGNORECASE)


def encode_js_data(obj: dict) -> str:
    """Serialize obj as HTML-script-safe JSON (safe against </script>, <!--, U+2028/U+2029)."""
    raw = json.dumps(obj, ensure_ascii=False, separators=(",", ":"))
    return (
        raw.replace("</", "<\\/")
        .replace("<!--", "<\\!--")
        .replace("\u2028", "\\u2028")
        .replace("\u2029", "\\u2029")
    )


def build() -> None:
    tpl = TEMPLATE.read_text(encoding="utf-8")

    hljs_themes_block = (
        f'<style id="hljs-theme-dark" media="all">\n'
        f'{escape_inline_style(HLJS_DARK_CSS.read_text(encoding="utf-8").strip())}\n'
        f'</style>\n'
        f'<style id="hljs-theme-light" media="not all">\n'
        f'{escape_inline_style(HLJS_LIGHT_CSS.read_text(encoding="utf-8").strip())}\n'
        f'</style>'
    )

    css_parts = [f"/* --- {p.name} --- */\n{p.read_text(encoding='utf-8').strip()}" for p in CSS_FILES]
    css_block = f"<style>\n{escape_inline_style('\n\n'.join(css_parts))}\n</style>"

    pages = {}
    for lang in LANGUAGES:
        content_path = DOCS / "content" / f"{lang}.html"
        pages[lang] = content_path.read_text(encoding="utf-8").strip()

    # Embed as an inline <script> payload (not <template>) so Chrome/Safari
    # "Save Page As -> Webpage, Complete" preserves all 5 languages verbatim.
    data_block = f"<script id=\"algocode-pages\">\nwindow.__ALGOCODE_PAGES__={encode_js_data(pages)};\n</script>"

    hljs_js = escape_inline_script(HLJS_JS.read_text(encoding="utf-8").strip())
    app_js = escape_inline_script(APP_JS.read_text(encoding="utf-8").strip())
    js_block = f"<script>\n{hljs_js}\n</script>\n<script>\n{app_js}\n</script>"

    output = (
        tpl.replace("<!-- INLINE_HLJS_THEMES -->", hljs_themes_block, 1)
        .replace("<!-- INLINE_CSS -->", css_block, 1)
        .replace("<!-- INLINE_DATA -->", data_block, 1)
        .replace("<!-- INLINE_JS -->", js_block, 1)
    )

    # Sanity checks: zero external network links/scripts in standalone output
    external_refs = re.findall(
        r'<(?:script|link|img)[^>]+(?:src|href)=["\']https?://[^"\']+["\']',
        output,
        flags=re.IGNORECASE,
    )
    if external_refs:
        raise RuntimeError(f"Found external network references in standalone output: {external_refs}")

    OUT.write_text(output, encoding="utf-8")
    size_kb = OUT.stat().st_size / 1024
    print(f"Built standalone offline {OUT.relative_to(ROOT)} ({size_kb:.1f} KB, {len(LANGUAGES)} embedded languages)")


if __name__ == "__main__":
    try:
        build()
    except Exception as exc:
        print(f"Build failed: {exc}", file=sys.stderr)
        sys.exit(1)
