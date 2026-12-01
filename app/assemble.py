"""Copy web files + photos into assets/ and generate media.js from media.json."""
import json, os, shutil, sys

root = os.path.dirname(os.path.abspath(__file__))
media_dir = os.path.join(root, "..", "media")
assets = os.path.join(root, "assets")
for f in os.listdir(os.path.join(root, "web")):
    shutil.copy(os.path.join(root, "web", f), os.path.join(assets, f))
img_out = os.path.join(assets, "img")
if os.path.isdir(img_out):
    shutil.rmtree(img_out)
os.makedirs(img_out)
meta = json.load(open(os.path.join(media_dir, "media.json"), encoding="utf-8"))
out = {}
for key, m in meta.items():
    src = os.path.join(media_dir, m["img"])
    if not os.path.exists(src):
        continue
    shutil.copy(src, os.path.join(img_out, os.path.basename(m["img"])))
    title = (m.get("title") or "").replace("File:", "")
    out[key] = {"img": m["img"], "title": title, "credit": m.get("credit") or "", "license": m.get("license") or "", "source": m.get("source") or ""}
with open(os.path.join(assets, "media.js"), "w", encoding="utf-8") as f:
    f.write("window.MEDIA = " + json.dumps(out, ensure_ascii=False, indent=1) + ";\n")
print("assets ready:", len(out), "photos")
