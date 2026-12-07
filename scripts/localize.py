"""Fill missing Simplified Chinese descriptions, retaining reviewed translations."""

import concurrent.futures
import json
import re
import sys
import time
from urllib.parse import urlencode
from urllib.request import Request, urlopen

from catalog import HAN, SOURCE, clean, read_upstream


def translate(lines):
    query = urlencode(dict(client="gtx", sl="en", tl="zh-CN", dt="t", q="\n".join(lines)))
    for attempt in range(3):
        try:
            request = Request("https://translate.googleapis.com/translate_a/single?" + query,
                              headers={"User-Agent": "Mozilla/5.0"})
            with urlopen(request, timeout=16) as response:
                chunks = json.load(response)[0]
            original = "".join(c[1] or "" for c in chunks if c and len(c) >= 2)
            translated = "".join(c[0] or "" for c in chunks if c and len(c) >= 2)
            aligned = [clean(line) for line in original.splitlines()] == lines
            localized = [clean(line) for line in translated.splitlines()]
            if aligned and len(localized) == len(lines):
                return [(k, v) for k, v in zip(lines, localized) if HAN.search(v)]
            break
        except (OSError, ValueError, TypeError) as error:
            if attempt == 2:
                print(f"Translation request failed: {error}", file=sys.stderr, flush=True)
                return []
            time.sleep(0.6 * (attempt + 1))
    if len(lines) < 2:
        return []
    middle = len(lines) // 2
    return translate(lines[:middle]) + translate(lines[middle:])


def main():
    destination = SOURCE / "zh-CN.json"
    existing = json.loads(destination.read_text(encoding="utf-8")) if destination.exists() else {}
    descriptions = list(dict.fromkeys(entry["en"] for entry in read_upstream()[0]))
    missing = [line for line in descriptions if line not in existing]
    batches = []
    batch = []
    for line in missing:
        if batch and (len(batch) >= 22 or len(urlencode({"q": "\n".join([*batch, line])})) > 2800):
            batches.append(batch)
            batch = []
        batch.append(line)
    if batch:
        batches.append(batch)
    print(f"Localizing {len(missing)} unique descriptions in {len(batches)} batches", flush=True)
    with concurrent.futures.ThreadPoolExecutor(max_workers=8) as executor:
        pending = [executor.submit(translate, lines) for lines in batches]
        for index, task in enumerate(concurrent.futures.as_completed(pending), 1):
            for key, value in task.result():
                existing[key] = re.sub(r"\s+([，。！？；：])", r"\1", value)
            if index % 12 == 0 or index == len(batches):
                temp = destination.with_suffix(".tmp")
                temp.write_text(json.dumps(existing, ensure_ascii=False, indent=2, sort_keys=True) + "\n",
                                encoding="utf-8", newline="\n")
                temp.replace(destination)
                print(f"{index}/{len(batches)} batches; {len(existing)}/{len(descriptions)} localized", flush=True)
    unresolved = [line for line in missing if line not in existing]
    if unresolved:
        print(json.dumps(unresolved, ensure_ascii=True, indent=2))
        sys.exit(1)


if __name__ == "__main__":
    main()
