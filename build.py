"""Build one dependency-free browser module from the small source tree."""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SRC = ROOT / "src"
def bundle():
    parts = ["// Citadel Light Studio | Personal self-hosting beta | See terms.txt",
             "const skin = " + json.dumps((SRC / "skin.css").read_text(encoding="utf-8")) + ";",
             "const designerSkin = " + json.dumps((SRC / "designer.css").read_text(encoding="utf-8")) + ";"]
    for filename in ("looks.js", "engine.js", "art.js", "spaces.js", "layout.js",
                     "custom.js", "designer.js", "card.js"):
        body = (SRC / filename).read_text(encoding="utf-8")
        parts.append("\n".join(line.removeprefix("export ") for line in body.splitlines()
                               if not line.startswith("import ")))
    return ("\n\n".join(parts) + "\n").encode("utf-8")

if __name__ == "__main__":
    path = ROOT / "dist" / "citadel-light-studio.js"
    path.parent.mkdir(exist_ok=True)
    path.write_bytes(bundle())
