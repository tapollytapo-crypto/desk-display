import datetime
import json
import re
import urllib.request
import xml.etree.ElementTree as ET

RSS_URL = "https://news.google" + ".com" + "/rss/search?q=Philippine+fuel+pump+price+adjustment+DOE+gasoline+diesel&hl=en-PH&gl=PH&ceid=PH:en"

def fetch_deltas():
    req = urllib.request.Request(RSS_URL, headers={"User-Agent": "Mozilla/5.0"})
    xml_data = urllib.request.urlopen(req, timeout=15).read()
    root = ET.fromstring(xml_data)
    text_blob = " ".join((item.findtext("title") or "") + " " + (item.findtext("description") or "") for item in root.findall(".//item")[:8])
    
    def extract(fuel_kw):
        m = re.search(rf"{fuel_kw}[^0-9\+\-]{{0,35}}(?:by\s*)?(?:P|PHP|₱)?\s*([0-9]+\.[0-9]{{2}})", text_blob, re.I)
        if not m:
            return None
        val = float(m.group(1))
        window = text_blob[max(0, m.start()-45):min(len(text_blob), m.end()+25)].lower()
        if any(w in window for w in ["rollback", "cut", "decrease", "drop", "lower", "slash"]):
            return -val
        if any(w in window for w in ["hike", "increase", "up", "raise", "jump"]):
            return val
        return None

    return extract("gasoline"), extract("diesel")

def main():
    with open("data.js", "r", encoding="utf-8") as f:
        content = f.read()

    m = re.search(r"var\s+FUEL_HISTORY\s*=\s*(\[.*?\]);", content, re.S)
    if not m:
        return

    raw_js = re.sub(r"(\{|,)\s*([a-zA-Z0-9_]+)\s*:", r'\1 "\2":', m.group(1)).replace("'", '"')
    history = json.loads(raw_js)

    manila_now = datetime.datetime.utcnow() + datetime.timedelta(hours=8)
    today_str = manila_now.strftime("%b %-d, %Y") if hasattr(manila_now, "strftime") else ""
    today_str = f"{manila_now.strftime('%b')} {manila_now.day}, {manila_now.year}"

    if history and history[0].get("date") == today_str and history[0].get("type") == "curr":
        return

    curr_row = next((r for r in history if r.get("type") == "curr"), history[0])
    gas_d, dsl_d = fetch_deltas()

    if gas_d is None and dsl_d is None:
        return

    new_u = f"{float(curr_row['u']) + (gas_d or 0.0):.2f}"
    new_p = f"{float(curr_row['p']) + (gas_d or 0.0):.2f}"
    new_d = f"{float(curr_row['d']) + (dsl_d or 0.0):.2f}"

    cleaned = [r for r in history if r.get("type") != "est"]
    for r in cleaned:
        r["tag"] = ""
        r["type"] = "past"

    cleaned.insert(0, {"date": today_str, "tag": "Current", "type": "curr", "u": new_u, "p": new_p, "d": new_d})
    cleaned = cleaned[:6]

    rows_js = ",\n".join(
        f"  {{ date: '{r['date']}', tag: '{r['tag']}', type: '{r['type']}', u: '{r['u']}', p: '{r['p']}', d: '{r['d']}' }}"
        for r in cleaned
    )
    new_block = f"var FUEL_HISTORY = [\n{rows_js}\n];"
    updated = content[:m.start()] + new_block + content[m.end():]

    with open("data.js", "w", encoding="utf-8") as f:
        f.write(updated)

if __name__ == "__main__":
    main()
