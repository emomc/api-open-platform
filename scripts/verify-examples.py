"""Make one read-only request per distinct sample and check its documented result."""

import collections
import concurrent.futures
import json
from urllib.error import HTTPError
from urllib.request import Request, urlopen

from catalog import SOURCE


def verify(ids, sample):
    origin = "https://api-tujian.ryobenkin47.chatgpt.site"
    headers = {"User-Agent": f"APITujian/1.0 ({origin})", "Origin": origin, **sample.get("headers", {})}
    try:
        with urlopen(Request(sample["endpoint"], headers=headers), timeout=16) as response:
            status = response.status
            cors = response.headers.get("Access-Control-Allow-Origin") in ("*", origin)
            if sample["responseType"] == "image":
                assert response.headers.get_content_type().startswith("image/"), "Expected an image"
            else:
                value = json.load(response)
                for key in sample["check"].split("."):
                    value = value[int(key)] if isinstance(value, list) else value[key]
                assert value is not None, "Empty result"
        return {"ids": ids, "ok": True, "status": status, "cors": cors}
    except (HTTPError, OSError, TypeError, ValueError, KeyError, IndexError, AssertionError) as error:
        return {"ids": ids, "ok": False, "error": str(error)}


def main():
    guides = json.loads((SOURCE / "examples.json").read_text(encoding="utf-8"))
    unique = collections.defaultdict(list)
    for identifier, example in guides.items():
        unique[example["endpoint"]].append(identifier)
    with concurrent.futures.ThreadPoolExecutor(max_workers=8) as pool:
        for result in pool.map(lambda ids: verify(ids, guides[ids[0]]), unique.values()):
            print(json.dumps(result, ensure_ascii=True), flush=True)


if __name__ == "__main__":
    main()
