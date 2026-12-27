"""Fill image_url for shoe products by searching the web.
    pip install duckduckgo-search httpx
    python fetch_images_shoes.py
Writes shoes_products_with_images.json. Spot-check the results.
"""
import argparse, json, time
from pathlib import Path
import httpx
from ddgs import DDGS

ap = argparse.ArgumentParser()
ap.add_argument("--file", default="shoes_products.json")
ap.add_argument("--out", default="static/images/shoes")
ap.add_argument("--url-base", default="http://127.0.0.1:8001/static/images/shoes")
a = ap.parse_args()
products = json.load(open(a.file, encoding="utf-8"))
http = httpx.Client(
    timeout=15.0,
    follow_redirects=True,
    headers={"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36"},
)

folder = Path(a.out)
folder.mkdir(parents=True, exist_ok=True)

def download(url, pid):
    try:
        r = http.get(url)
        kind = r.headers.get("content-type", "").split(";")[0].strip().lower()
        ext = {"image/jpeg": "jpg", "image/jpg": "jpg", "image/png": "png", "image/webp": "webp"}.get(kind)
        if r.status_code != 200 or not ext or len(r.content) < 3072:
            return None
        (folder / f"{pid}.{ext}").write_bytes(r.content)
        return f"{a.url_base}/{pid}.{ext}"
    except Exception:
        return None

with DDGS() as ddgs:
    for i, p in enumerate(products, 1):
        if p.get("image_url"):
            continue
        try:
            hits = ddgs.images(f'{p["title"]} shoe product photo', max_results=8)
        except Exception as e:
            print(f"[{i}] search error: {e}"); time.sleep(3); continue
        for h in hits:
            u = h.get("image", "")
            local = download(u, p["product_id"]) if u.startswith("https://") else None
            if local:
                p["image_url"] = local
                break
        print(f"[{i}/{len(products)}] {p['title'][:45]:45s} -> {'OK' if p.get('image_url') else 'none'}")
        time.sleep(1.2)

json.dump(products, open("shoes_products_with_images.json", "w", encoding="utf-8"), indent=2, ensure_ascii=False)
print("saved shoes_products_with_images.json")
