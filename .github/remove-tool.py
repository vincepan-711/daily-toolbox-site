import os
import re
import shutil
from pathlib import Path

slug = os.environ["TOOL"]
if not re.fullmatch(r"[a-z0-9-]+", slug):
    raise SystemExit("Invalid tool ID")
index = Path("index.html")
source = index.read_text()
pattern = rf'<a class="catalog"[^>]*href="\./{re.escape(slug)}/"[^>]*>.*?</a>'
updated, count = re.subn(pattern, "", source, flags=re.S)
if count != 1 or not (Path(slug) / "index.html").is_file():
    raise SystemExit("Tool is not published")
shutil.rmtree(slug)
index.write_text(updated)
