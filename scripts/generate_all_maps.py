#!/usr/bin/env python3
"""Generate every bidirectional map pair supported by local source texts."""

import itertools
import re
from pathlib import Path

from generate_map import MAP_DIR, SOURCE_DIR, make_maps
from update_js_loaders import main as update_js_loaders


SOURCE_PATTERN = re.compile(r"all_quran_([a-z]+(?:_[a-z]+)*)\.txt")
SOURCE_IDS = {
    "douri_kisai": "dourikisai",
    "ibn_dhakwan": "ibndhakwan",
    "ibn_jammaz": "ibnjammaz",
    "khalaf_hamzah": "khalafhamzah",
}
SOURCE_FILES = {reading: filename for filename, reading in SOURCE_IDS.items()}


def main():
    readings = sorted(
        SOURCE_IDS.get(match.group(1), match.group(1))
        for path in SOURCE_DIR.glob("all_quran_*.txt")
        if (match := SOURCE_PATTERN.fullmatch(path.name))
    )
    if len(readings) < 2:
        raise SystemExit(
            f"Place at least two all_quran_<reading>.txt files in {SOURCE_DIR} first."
        )

    pairs = list(itertools.combinations(readings, 2))
    missing_pairs = [
        (source, target)
        for source, target in pairs
        if not (MAP_DIR / f"{SOURCE_FILES.get(source, source)}_{SOURCE_FILES.get(target, target)}_map.json").exists()
        or not (MAP_DIR / f"{SOURCE_FILES.get(target, target)}_{SOURCE_FILES.get(source, source)}_map.json").exists()
    ]
    for index, (source, target) in enumerate(missing_pairs, start=1):
        print(f"[{index}/{len(missing_pairs)}] Generating {source} <-> {target}", flush=True)
        make_maps(source, target)

    update_js_loaders()
    print(f"Ensured {len(pairs)} reading pairs ({len(pairs) * 2} directions) for {len(readings)} readings; generated {len(missing_pairs)} missing pairs.")


if __name__ == "__main__":
    main()
