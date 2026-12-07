"""Import the pinned Public APIs README and build the portable catalog."""

import argparse
import collections
import hashlib
import json
import re
from pathlib import Path
from urllib.parse import urlsplit


ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "source"
REPO = "https://github.com/public-apis/public-apis"
LINK = re.compile(r"\[([^\]]+)\]\(((?:https?://|//)[^\s]+?)\)(?=\s*(?:[·|]|$))")
MAIN_LINK = re.compile(r"\[([^\]]+)\]\((.+)\)")
TABLE_START = re.compile(r"^\s*\|?\s*(?:API|Name)\s*\|\s*Description\s*\|")
HAN = re.compile(r"[\u3400-\u9fff]")
VENDOR_DESCRIPTION = {
    "Mediastack": "Live and historical news articles from international sources",
    "Positionstack": "Forward and reverse geocoding for addresses and geographic coordinates",
    "Countrylayer": "Country data including names, currencies, languages and country codes",
    "Serpstack": "Structured Google search results for web, image and news queries",
    "Scrapestack": "A web scraping API that retrieves pages through a managed proxy",
}


def fields(line):
    parts = re.split(r"(?<!\\)\|", line.strip().removeprefix("|").removesuffix("|"))
    return [item.strip().replace(r"\|", "|") for item in parts]


def url(value):
    value = value.strip()
    if value.startswith("//"):
        value = "https:" + value
    parsed = urlsplit(value)
    if parsed.scheme not in ("https", "http") or not parsed.netloc:
        raise ValueError(f"Invalid catalog link: {value!r}")
    return value


def links(value):
    return [dict(label="Postman 集合" if title.startswith("<img") else
                 "产品文档" if title == "Documentation" else title, url=url(link))
            for title, link in LINK.findall(value)]


def clean(value):
    return re.sub(r"\s+", " ", value).strip()


def read_upstream():
    group = ""
    in_table = False
    tables = collections.Counter()
    vendor_products = []
    records = []
    for number, line in enumerate((SOURCE / "README.upstream.md").read_text(encoding="utf-8").splitlines(), 1):
        if re.match(r"^#{2,3} ", line):
            group = line.split(" ", 1)[1].strip()
            in_table = False
        if group == "APIs Covered Under APILayer Suite!" and line.startswith("- ["):
            match = MAIN_LINK.fullmatch(line[2:].strip())
            if not match:
                raise ValueError(f"Unrecognized APILayer suite row {number}")
            vendor_products.append((*match.groups(), number))
        if TABLE_START.match(line):
            in_table = True
            continue
        if not in_table:
            continue
        if not line.strip():
            in_table = False
            continue
        row = fields(line)
        if re.fullmatch(r":?-+:?", row[0]):
            continue
        match = MAIN_LINK.fullmatch(row[0])
        if not match:
            raise ValueError(f"Unrecognized {group} row {number}: {line}")
        name, link = match.groups()
        entry = dict(name=clean(name), url=url(link), en=clean(row[1]), group=group,
                     line=number, auth="Unknown", https="Unknown", cors="Unknown")
        if group == "MCP Servers":
            entry.update(kind="mcp", auth=row[2].replace("`", ""),
                         transport=row[3].replace("`", ""), links=links(row[4]))
        elif group == "APILayer APIs":
            entry.update(kind="vendor", links=links(row[2]))
        else:
            if len(row) < 5:
                raise ValueError(f"Missing metadata on line {number}")
            auth, https, cors = (cell.replace("`", "") for cell in row[2:5])
            entry.update(kind="api", auth=auth, https=https, cors=cors)
            if extras := links(" · ".join(row[5:])):
                entry["links"] = extras
        if not entry["en"]:
            raise ValueError(f"Empty description on line {number}")
        records.append(entry)
        tables[group] += 1

    for name, link, number in vendor_products:
        match = next((record for record in records if record["group"] == "APILayer APIs"
                      and record["name"].casefold() == name.casefold()), None)
        if match is not None:
            related = match.setdefault("links", [])
            if not any(item["url"] == link for item in related):
                related.append(dict(label="APILayer 套件", url=url(link)))
            continue
        records.append(dict(name=name, url=url(link), en=VENDOR_DESCRIPTION[name], group="APILayer APIs",
                            line=number, auth="Unknown", https="Unknown", cors="Unknown", kind="vendor"))
    ids = collections.Counter()
    for entry in records:
        slug = re.sub(r"[^a-z0-9]+", "-", entry["name"].lower()).strip("-") or "api"
        identity = "\0".join(entry[k] for k in ("group", "name", "url"))
        base = f"{slug[:48]}-{hashlib.sha256(identity.encode()).hexdigest()[:8]}"
        ids[base] += 1
        entry["id"] = base if ids[base] == 1 else f"{base}-{ids[base]}"
    return records, tables


def categories():
    groups = []
    for line in (SOURCE / "categories.tsv").read_text(encoding="utf-8").splitlines():
        if not line.strip() or line.startswith("#"):
            continue
        name, label, icon, tint, keywords, task, check = line.split("\t")
        groups.append(dict(name=name, label=label, icon=icon, tint=tint,
                           keywords=keywords, task=task, check=check))
    return groups


def render(check=False):
    records, tables = read_upstream()
    groups = categories()
    counts = collections.Counter(row["group"] for row in records)
    if len(counts) != len(groups) or set(counts) != {group["name"] for group in groups}:
        raise ValueError("Category labels must match upstream tables")
    for group in groups:
        group["count"] = counts[group["name"]]
    localized = json.loads((SOURCE / "zh-CN.json").read_text(encoding="utf-8"))
    overrides = json.loads((SOURCE / "zh-overrides.json").read_text(encoding="utf-8"))
    guides = json.loads((SOURCE / "examples.json").read_text(encoding="utf-8"))
    snapshot = json.loads((SOURCE / "snapshot.json").read_text(encoding="utf-8"))
    counts = collections.Counter()
    used_guides = set()
    verified = 0
    for record in records:
        description = overrides.get(record["id"], localized.get(record["en"], ""))
        if not HAN.search(description):
            raise ValueError(f"Missing Chinese description on line {record['line']}: {record['en']}")
        record["zh"] = description
        counts[record["kind"]] += 1
        if record["id"] in guides:
            if record["kind"] != "api":
                raise ValueError("HTTP guide attached to a non-HTTP catalog record")
            guide = guides[record["id"]]
            for key in ("title", "endpoint", "docs", "params", "result", "note", "responseType"):
                if not guide.get(key) and key != "params":
                    raise ValueError(f"Guide {record['id']} is missing {key}")
            url(guide["endpoint"])
            url(guide["docs"])
            if guide.get("live") and (not guide.get("verified") or guide.get("headers") or not guide["endpoint"].startswith("https://")):
                raise ValueError("Browser testing requires a verified, credential-free HTTPS example")
            record["example"] = guide
            used_guides.add(record["id"])
            verified += bool(guide.get("verified"))
    if unused := set(guides) - used_guides:
        raise ValueError(f"Examples could not be attached: {sorted(unused)}")
    if unused := set(overrides) - {record["id"] for record in records}:
        raise ValueError(f"Unused translations: {sorted(unused)}")

    data = dict(meta=dict(**snapshot, repo=REPO, total=len(records), categoryCount=len(groups),
                          tableRows=sum(tables.values()), suiteProducts=len(records) - sum(tables.values()),
                          authFree=sum(r["auth"] == "No" for r in records), examples=verified,
                          documentedExamples=len(used_guides), **counts),
                categories=groups, entries=records)
    # JS keeps the site usable when index.html is opened directly from disk.
    payload = json.dumps(data, ensure_ascii=False, separators=(",", ":"))
    for relative, serialized in (("assets/catalog.js", "window.API_CATALOG=" + payload + ";\n"),
                                 ("public-apis.json", payload + "\n")):
        target = ROOT / "dist" / relative
        if check:
            if target.read_text(encoding="utf-8") != serialized:
                raise ValueError(f"dist/{relative} is stale; run python scripts/catalog.py")
        else:
            target.write_text(serialized, encoding="utf-8", newline="\n")
    print(json.dumps(data["meta"], ensure_ascii=True))


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="Validate the generated artifact without writing it")
    parser.add_argument("--list", action="store_true", help="Print upstream names, IDs and links")
    args = parser.parse_args()
    if args.list:
        for entry in read_upstream()[0]:
            print(f"{entry['id']}\t{entry['group']}\t{entry['name']}\t{entry['url']}")
    else:
        render(check=args.check)
