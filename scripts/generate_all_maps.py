#!/usr/bin/env python3
"""Generate every bidirectional map pair supported by local source texts."""

import itertools
import re
from pathlib import Path

from generate_map import SOURCE_DIR, make_maps
from update_js_loaders import main as update_js_loaders


SOURCE_PATTERN = re.compile(r"all_quran_([a-z]+)\.txt")


def main():
    readings = sorted(
        match.group(1)
        for path in SOURCE_DIR.glob("all_quran_*.txt")
        if (match := SOURCE_PATTERN.fullmatch(path.name))
    )
    if len(readings) < 2:
        raise SystemExit(
            f"Place at least two all_quran_<reading>.txt files in {SOURCE_DIR} first."
        )

    pairs = list(itertools.combinations(readings, 2))
    for index, (source, target) in enumerate(pairs, start=1):
        print(f"[{index}/{len(pairs)}] Generating {source} <-> {target}", flush=True)
        make_maps(source, target)

    update_js_loaders()
    print(f"Generated {len(pairs)} reading pairs ({len(pairs) * 2} directions) for {len(readings)} readings.")


if __name__ == "__main__":
    main()
