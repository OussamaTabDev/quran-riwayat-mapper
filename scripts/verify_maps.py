#!/usr/bin/env python3
"""Verify every published riwaya map, inverse link, and packaged data copy."""

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
MAP_DATA = ROOT / "data" / "maps"
PACKAGE_DATA = ROOT / "quran_ayah_map" / "maps"
MAP_PATTERN = re.compile(r"([a-z]+)_([a-z]+)_map\.json")
LOADER_PATTERN = re.compile(
    r"'([a-z]+-[a-z]+)': \(\) => import\('\.\./data/maps/([a-z]+_[a-z]+_map\.json)'"
)
EXPECTED_SURAH_KEYS = [str(number) for number in range(1, 115)]


def read_map(path):
    try:
        value = json.loads(path.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError) as error:
        raise ValueError(f"Cannot read valid JSON from {path}: {error}") from error
    if not isinstance(value, dict) or list(value) != EXPECTED_SURAH_KEYS:
        raise ValueError(f"{path.name}: expected surah keys 1-114 in order")
    for surah, ayat in value.items():
        if not isinstance(ayat, dict) or not ayat:
            raise ValueError(f"{path.name}: surah {surah} is empty or malformed")
        expected_ayat_keys = [str(number) for number in range(1, len(ayat) + 1)]
        if list(ayat) != expected_ayat_keys:
            raise ValueError(f"{path.name}: surah {surah} ayah keys are not sequential")
        for ayah, related in ayat.items():
            if not isinstance(related, list) or not related:
                raise ValueError(f"{path.name}: surah {surah}, ayah {ayah} has no mapped ayat")
            if any(type(number) is not int or number < 1 for number in related):
                raise ValueError(f"{path.name}: surah {surah}, ayah {ayah} has invalid map values")
            if related != sorted(set(related)):
                raise ValueError(f"{path.name}: surah {surah}, ayah {ayah} has unsorted/duplicate values")
    return value


def main():
    directions = {}
    for source_path in sorted(MAP_DATA.glob("*_map.json")):
        match = MAP_PATTERN.fullmatch(source_path.name)
        if not match:
            raise ValueError(f"Unexpected map filename: {source_path.name}")
        source, target = match.groups()
        package_path = PACKAGE_DATA / source_path.name
        if not package_path.is_file():
            raise ValueError(f"Missing Python package copy: {source_path.name}")
        if source_path.read_bytes() != package_path.read_bytes():
            raise ValueError(f"Python package copy differs from canonical map: {source_path.name}")
        directions[(source, target)] = read_map(source_path)
    if not directions:
        raise ValueError(f"No map files found under {MAP_DATA}")
    readings = {reading for direction in directions for reading in direction}
    expected_directions = {
        (source, target)
        for source in readings
        for target in readings
        if source != target
    }
    missing_directions = expected_directions - directions.keys()
    if missing_directions:
        raise ValueError(f"Missing reading directions: {sorted(missing_directions)}")
    extras = {path.name for path in PACKAGE_DATA.glob("*_map.json")} - {
        f"{source}_{target}_map.json" for source, target in directions
    }
    if extras:
        raise ValueError(f"Python package has maps with no canonical copy: {sorted(extras)}")
    loader_text = (ROOT / "javascript" / "index.js").read_text(encoding="utf-8")
    js_directions = {
        direction: filename
        for direction, filename in LOADER_PATTERN.findall(loader_text)
    }
    expected_js_directions = {
        f"{source}-{target}": f"{source}_{target}_map.json"
        for source, target in directions
    }
    if js_directions != expected_js_directions:
        missing = sorted(expected_js_directions.keys() - js_directions.keys())
        stale = sorted(js_directions.keys() - expected_js_directions.keys())
        raise ValueError(
            f"JavaScript map loader is stale (missing={missing}, stale={stale}); "
            "run scripts/update_js_loaders.py"
        )
    manifest_path = ROOT / "site" / "assets" / "maps.json"
    manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
    expected_readings = sorted(readings)
    expected_manifest_directions = sorted(f"{source}-{target}" for source, target in directions)
    if manifest.get("readings") != expected_readings:
        raise ValueError("Demo map manifest readings are stale; run scripts/update_js_loaders.py")
    if manifest.get("directions") != expected_manifest_directions:
        raise ValueError("Demo map manifest directions are stale; run scripts/update_js_loaders.py")
    expected_ayah_counts = {}
    for reading in expected_readings:
        source_map = next(
            directions[(reading, target)]
            for target in expected_readings
            if target != reading
        )
        expected_ayah_counts[reading] = [
            len(source_map[str(surah)]) for surah in range(1, 115)
        ]
    if manifest.get("ayahCounts") != expected_ayah_counts:
        raise ValueError("Demo ayah counts are stale; run scripts/update_js_loaders.py")

    entries_checked = links_checked = 0
    for (source, target), source_map in directions.items():
        reverse_map = directions.get((target, source))
        if reverse_map is None:
            raise ValueError(f"Missing inverse map for {source}->{target}")
        for surah, ayat in source_map.items():
            for source_ayah, targets in ayat.items():
                entries_checked += 1
                for target_ayah in targets:
                    links_checked += 1
                    reverse_ayat = reverse_map[surah].get(str(target_ayah))
                    if reverse_ayat is None or int(source_ayah) not in reverse_ayat:
                        raise ValueError(
                            f"Missing reverse link: {source}->{target} "
                            f"surah {surah}, ayah {source_ayah}->{target_ayah}"
                        )

    print(
        f"Verified {len(directions)} directions, {entries_checked} ayah entries, "
        f"{links_checked} reversible links across {len(readings)} readings, "
        f"114 surahs per map, and all Python data copies."
    )


if __name__ == "__main__":
    main()
