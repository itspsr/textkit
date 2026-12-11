"""Build browser bundles, or stage a clean source directory for Apple's converter."""
import argparse
import json
import shutil
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile

root = Path(__file__).resolve().parents[1]
parser = argparse.ArgumentParser()
parser.add_argument("target", choices=["chromium", "firefox", "safari"])
args = parser.parse_args()
manifest = json.loads((root / "manifest.json").read_text())
if args.target == "firefox":
    del manifest["background"]["service_worker"]
else:
    del manifest["browser_specific_settings"]
    del manifest["background"]["scripts"]
stage = root / "dist" / args.target
if stage.exists():
    shutil.rmtree(stage)
stage.mkdir(parents=True)
(stage / "manifest.json").write_text(json.dumps(manifest, indent=2))
for name in ["popup.html", "popup.js", "styles.css", "LICENSE"]:
    shutil.copyfile(root / name, stage / name)
for name in ["assets", "docs/workbench"]:
    shutil.copytree(root / name, stage / name)
with ZipFile(stage.parent / f"textkit-{args.target}.zip", "w", ZIP_DEFLATED) as bundle:
    for file in sorted(stage.rglob("*")):
        if file.is_file():
            bundle.write(file, file.relative_to(stage))
