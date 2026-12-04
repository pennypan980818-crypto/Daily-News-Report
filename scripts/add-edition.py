"""Append one verified issue in a disposable Git checkout."""
import datetime as dt
import argparse
import hashlib
import json
from pathlib import Path
import re
from urllib.parse import urlsplit


def require(ok, message):
    if not ok:
        raise ValueError(message)


def has_text(obj, keys):
    for key in keys:
        require(isinstance(obj.get(key), str) and obj[key].strip(), f"Missing text: {key}")


def check_url(value):
    url = urlsplit(value)
    require(url.scheme in ("http", "https") and url.hostname, f"Invalid source: {value}")


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("draft", type=Path)
    parser.add_argument("--reference", type=Path)
    parser.add_argument("--supplement", action="store_true")
    args = parser.parse_args()
    data_path = Path("issues.js")
    current, metadata = data_path.read_text(encoding="utf-8").removeprefix("const issues = ").split(";\n\nconst editions = ")
    issues = json.loads(current)
    editions = json.loads(metadata.strip().removesuffix(";"))
    draft = json.loads(args.draft.read_text(encoding="utf-8-sig"))
    day = draft["date"]
    issue_date = dt.date.fromisoformat(day)
    if day in issues and not args.supplement:
        require(day in editions, "Incomplete existing issue")
        print("Already published:", day)
        return
    today = dt.datetime.now(dt.timezone(dt.timedelta(hours=8))).date()
    require(day == issue_date.isoformat() and max(issues) <= day <= today.isoformat(), "Invalid issue date")
    rows, edition = draft["articles"], draft["edition"]
    require(isinstance(rows, list) and rows, "No verified items")
    ids = set()
    previous_papers = {r["url"].lower().rstrip("/") for key, existing in issues.items() if key != day for r in existing if r["section"] in ("solar", "peem")}
    sections = ("ai", "semi", "fin", "opt", "peem", "solar")
    for r in rows:
        has_text(r, ("id","title","fact","source","analysis","url","date"))
        require(re.fullmatch(r"[a-z0-9-]+", r["id"]) and r["id"] not in ids, "Duplicate or invalid article ID")
        ids.add(r["id"])
        require(r["section"] in sections and isinstance(r["rank"], int) and r["rank"] > 0, "Invalid section or rank")
        require(isinstance(r["tags"], list) and all(isinstance(t,str) for t in r["tags"]), "Invalid tags")
        check_url(r["url"])
        published = dt.datetime.fromisoformat(r["date"].replace("Z","+00:00"))
        age = (issue_date - published.date()).days
        require(age >= 0, "Future-dated source")
        if r["section"] in ("solar", "peem"):
            key = r["url"].lower().rstrip("/")
            require(age <= 90 and key not in previous_papers, "Old or already published paper")
            previous_papers.add(key)
            if r["section"] == "solar":
                require(r.get("topic") in ("space", "devices"), "Select one solar subsection")
        else:
            has_text(r, ("reported",))
            require(isinstance(r["opinions"], list), "Invalid opinions")
            for opinion in r["opinions"]:
                has_text(opinion, ("who","quote","url"))
                check_url(opinion["url"])
            for other in r.get("moreSources", []):
                has_text(other, ("name","url"))
                check_url(other["url"])
    has_text(edition, ("cutoff","tzLabel","disclaimer"))
    require([s["id"] for s in edition["sectors"]] == list(sections[:4]), "Expected four news sections")
    for s in edition["sectors"]:
        has_text(s, ("num","name","en","core"))
    has_text(edition["researchNotes"], ("peem","solar"))
    cover = edition["cover"]
    require(isinstance(cover,list) and len(cover)>=3 and all(isinstance(t,str) and t.strip() for t in cover) and set(cover[2:]) <= ids, "Invalid cover")
    for group, fields in (("signals", ("title","text")), ("trends", ("title","basis","counter","watch"))):
        require(isinstance(edition[group],list) and edition[group], f"Missing {group}")
        for item in edition[group]:
            has_text(item, fields)
            require(isinstance(item["refs"],list) and item["refs"] and set(item["refs"])<=ids, "Invalid evidence links")
    if day in issues:
        retained = {(r["id"], r["section"], r["url"]) for r in rows}
        require(all((r["id"], r["section"], r["url"]) in retained for r in issues[day]), "Supplement drops or replaces a published story")
    if args.reference:
        ref = args.reference.read_text(encoding="utf-8-sig")
        require(re.search(r"报告日[：:]\s*" + re.escape(day) + r"\b", ref), "Wrong reference edition")
        expected = re.search(r"新闻总数[：:]\s*(\d+)", ref)
        entries = re.findall(r"^- ([\w-]+) · [^\n]*?[｜|][^\n]*?[：:](https?://\S+)\s*$", ref, re.M)
        require(expected and len(dict(entries)) == len(entries) == int(expected[1]), "Incomplete reference manifest")
        mapped = {r["showinwayId"]: r for r in rows if r.get("showinwayId")}
        require(len(mapped) == sum(bool(r.get("showinwayId")) for r in rows) and set(mapped) == dict(entries).keys(), "Missing or duplicate reference story")
        for key, url in entries:
            r = mapped[key]
            require(r["section"] in sections[:4] and url in [r["url"], *(s["url"] for s in r.get("moreSources", []))], f"Missing original source for {key}")
        edition["showinway"] = True
    else:
        require(edition.get("referencePending") is True and not edition.get("showinway"), "Reference manifest required")
        require(not editions.get(day, {}).get("showinway"), "Cannot remove verified reference coverage")
    issues[day], editions[day] = rows, edition
    fmt = lambda obj: json.dumps(obj,ensure_ascii=False,indent=2)
    content = "const issues = "+fmt(issues)+";\n\nconst editions = "+fmt(editions)+";\n"
    html = Path("index.html").read_text(encoding="utf-8")
    version = day + "-" + hashlib.sha256(content.encode()).hexdigest()[:10]
    html, count = re.subn(r'issues\.js\?v=[^"]+', "issues.js?v="+version, html)
    require(count==1, "Missing issue data script")
    data_path.write_text(content,encoding="utf-8",newline="\n")
    Path("index.html").write_text(html,encoding="utf-8",newline="\n")
    print("Validated", day, len(rows), "items")


if __name__ == "__main__":
    main()
