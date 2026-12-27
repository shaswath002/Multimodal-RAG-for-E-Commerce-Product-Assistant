# pip install ddgs httpx
# python fetch_images_home.py --out <image folder> --url-base <image URL>
# Safe to re-run. To fix a photo, save it as <product_id>.jpg/.png/.webp in the folder and run again.
import argparse, json, sys, time
from pathlib import Path
import httpx
from ddgs import DDGS

ap = argparse.ArgumentParser()
ap.add_argument("--file", default="home_products.json")
ap.add_argument("--out", default="static/images/home")
ap.add_argument("--url-base", default="http://127.0.0.1:8001/static/images/home")
a = ap.parse_args()
products = json.load(open(a.file, encoding="utf-8"))
folder = Path(a.out)
folder.mkdir(parents=True, exist_ok=True)
http = httpx.Client(timeout=20.0, follow_redirects=True, headers={"User-Agent": "Mozilla/5.0"})
TYPES = {"image/jpeg": "jpg", "image/png": "png", "image/webp": "webp"}

def download(url, pid):
    try:
        r = http.get(url)
        ext = TYPES.get(r.headers.get("content-type", "").split(";")[0])
        if r.status_code != 200 or not ext or len(r.content) < 5000:
            return None
        path = folder / f"{pid}.{ext}"
        path.write_bytes(r.content)
        return path
    except Exception:
        return None

def find(p):
    for query in (p["title"] + " product photo", p["title"], p["title"] + " amazon.in"):
        try:
            hits = DDGS().images(query, max_results=15)
        except Exception as e:
            print("  search error:", e)
            time.sleep(10)
            continue
        for h in hits:
            path = download(h.get("image", ""), p["product_id"])
            if path:
                return path
        time.sleep(2)
    return None

missing = []
for i, p in enumerate(products, 1):
    pid = p["product_id"]
    old = [f for e in TYPES.values() for f in [folder / f"{pid}.{e}"] if f.exists()]
    path = old[0] if old else find(p)
    if path:
        p["image_url"] = f"{a.url_base}/{path.name}"
    else:
        missing.append(pid)
    print(f"[{i}/{len(products)}] {p['title'][:50]} -> {'OK' if path else 'MISSING'}")

json.dump(products, open("home_products_with_images.json", "w", encoding="utf-8"), indent=2, ensure_ascii=False)
print(f"{len(products) - len(missing)}/{len(products)} have images")
for pid in missing:
    print("MISSING", pid)
sys.exit(1 if missing else 0)
