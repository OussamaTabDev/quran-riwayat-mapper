#!/usr/bin/env python3
"""Verify every published riwaya map, inverse link, and packaged data copy."""

import hashlib
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
MAP_DATA = ROOT / "data" / "maps"
PACKAGE_DATA = ROOT / "quran_ayah_map" / "maps"
READING_FILES = {
    "albazzi", "aldoori", "alsosi", "douri_kisai", "hafs", "harith", "hisham",
    "ibn_dhakwan", "ibn_jammaz", "idris", "ishaq", "khalaf_hamzah", "khallad",
    "qaloon", "qumbul", "rawh", "ruways", "shouba", "wardan", "warsh",
}
MAP_PATTERN = re.compile(r"(.+)_map\.json")
SOURCE_ID_MAP = {
    "douri_kisai": "dourikisai",
    "ibn_dhakwan": "ibndhakwan",
    "ibn_jammaz": "ibnjammaz",
    "khalaf_hamzah": "khalafhamzah",
}
SOURCE_FILE_MAP = {reading: filename for filename, reading in SOURCE_ID_MAP.items()}
LOADER_PATTERN = re.compile(
    r"'([a-z]+(?:-[a-z]+)*)-([a-z]+(?:-[a-z]+)*)': \(\) => import\('\.\./data/maps/([a-z]+(?:_[a-z]+)*)_([a-z]+(?:_[a-z]+)*)_map\.json'"
)
EXPECTED_SURAH_KEYS = [str(number) for number in range(1, 115)]
VERSE_DIR = ROOT / "site" / "assets" / "verses"
VERSE_READINGS = {
    "hafs": None,
    "warsh": None,
    "qaloon": None,
    "albazzi": None,
    "aldoori": None,
    "alsosi": None,
    "qumbul": None,
    "shouba": None,
}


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


def verify_site_verses(manifest):
    expected_readings = set(manifest.get("verseReadings", []))
    if expected_readings != set(VERSE_READINGS):
        raise ValueError("Demo verse sources must match the verified preview editions")
    notice = VERSE_DIR / "NOTICE.txt"
    if not notice.is_file() or "King Fahd" not in notice.read_text(encoding="utf-8"):
        raise ValueError("Missing Quran text source notice: site/assets/verses/NOTICE.txt")
    source_path = VERSE_DIR / "source-manifest.json"
    try:
        source_manifest = json.loads(source_path.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError) as error:
        raise ValueError(f"Cannot read Quran asset source manifest: {error}") from error
    if source_manifest.get("revision") != "281dbbe8eed1370daa5a023b6cd81655cbfd6473":
        raise ValueError("Demo Quran text source manifest is not pinned to the expected revision")

    ayah_counts = {}
    source_readings = set(source_manifest.get("readings", {}))
    if source_readings != expected_readings:
        raise ValueError("Demo source provenance must match published preview editions")

    for reading in VERSE_READINGS:
        path = VERSE_DIR / f"{reading}.json"
        try:
            document = json.loads(path.read_text(encoding="utf-8"))
        except (OSError, json.JSONDecodeError) as error:
            raise ValueError(f"Cannot read demo verse data for {reading}: {error}") from error
        if document.get("reading") != reading or not isinstance(document.get("surahs"), dict):
            raise ValueError(f"Malformed demo verse data: {path.name}")
        upstream_entry = source_manifest.get("readings", {}).get(reading)
        if not isinstance(upstream_entry, dict) or upstream_entry.get("sourceType") != "pinned-upstream-edition":
            raise ValueError(f"Missing pinned source metadata for {reading}")
        for checksum in ("dataSha256", "previewSha256", "fontSha256"):
            if len(upstream_entry.get(checksum, "")) != 64:
                raise ValueError(f"Missing {checksum} for {reading}")
        if hashlib.sha256(path.read_bytes()).hexdigest() != upstream_entry["previewSha256"]:
            raise ValueError(f"Preview text data does not match its source manifest: {reading}")
        if not isinstance(upstream_entry.get("data"), str):
            raise ValueError(f"Missing upstream data path for {reading}")
        surahs = document["surahs"]
        if list(surahs) != EXPECTED_SURAH_KEYS:
            raise ValueError(f"{path.name}: expected surah keys 1-114 in order")
        ayah_counts[reading] = []
        for surah in EXPECTED_SURAH_KEYS:
            verses = surahs[surah]
            if not isinstance(verses, list) or not verses or any(
                not isinstance(text, str) or not text.strip() for text in verses
            ):
                raise ValueError(f"{path.name}: malformed text in surah {surah}")
            ayah_counts[reading].append(len(verses))

        font_path = ROOT / "site" / "assets" / "fonts" / "riwayat" / f"{reading}.woff2"
        if reading == "hafs":
            font_path = ROOT / "site" / "assets" / "fonts" / "original-hafs.woff"
        if not font_path.is_file() or not font_path.stat().st_size:
            raise ValueError(f"Missing reading-specific Quran font: {font_path.relative_to(ROOT)}")
        font_checksum = upstream_entry.get("fontSha256")
        font_source = upstream_entry.get("font")
        if not isinstance(font_checksum, str) or len(font_checksum) != 64 or not isinstance(font_source, str):
            raise ValueError(f"Missing source metadata for the {reading} font")
        if hashlib.sha256(font_path.read_bytes()).hexdigest() != font_checksum:
            raise ValueError(f"Reading font does not match its recorded unmodified copy: {reading}")
    return ayah_counts


def main():
    directions = {}
    for source_path in sorted(MAP_DATA.glob("*_map.json")):
        match = MAP_PATTERN.fullmatch(source_path.name)
        if not match:
            raise ValueError(f"Unexpected map filename: {source_path.name}")
        stem = match.group(1)
        candidates = [
            (source, target)
            for source in READING_FILES
            for target in READING_FILES
            if source != target and stem == f"{source}_{target}"
        ]
        if len(candidates) != 1:
            raise ValueError(f"Unexpected or ambiguous map filename: {source_path.name}")
        source_file, target_file = candidates[0]
        source = SOURCE_ID_MAP.get(source_file, source_file)
        target = SOURCE_ID_MAP.get(target_file, target_file)
        package_path = PACKAGE_DATA / source_path.name
        if not package_path.is_file():
            raise ValueError(f"Missing Python package copy: {source_path.name}")
        if source_path.read_bytes() != package_path.read_bytes():
            raise ValueError(f"Python package copy differs from canonical map: {source_path.name}")
        directions[(source, target)] = read_map(source_path)
    if not directions:
        raise ValueError(f"No map files found under {MAP_DATA}")
    readings = {reading for direction in directions for reading in direction}
    source_readings = {source for source, _ in directions}
    target_readings = {target for _, target in directions}
    if source_readings != target_readings:
        raise ValueError("Map directions do not cover a consistent set of source and target readings")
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
        f"{SOURCE_FILE_MAP.get(source, source)}_{SOURCE_FILE_MAP.get(target, target)}_map.json"
        for source, target in directions
    }
    if extras:
        raise ValueError(f"Python package has maps with no canonical copy: {sorted(extras)}")
    loader_text = (ROOT / "javascript" / "index.js").read_text(encoding="utf-8")
    js_directions = {
        f"{source}-{target}": f"{source_file}_{target_file}_map.json"
        for source, target, source_file, target_file in LOADER_PATTERN.findall(loader_text)
    }
    expected_js_directions = {}
    for source, target in directions:
        source_file = SOURCE_FILE_MAP.get(source, source)
        target_file = SOURCE_FILE_MAP.get(target, target)
        expected_js_directions[f"{source}-{target}"] = f"{source_file}_{target_file}_map.json"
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
    expected_manifest_directions = sorted(
        f"{source}-{target}"
        for source, target in directions
    )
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
        raise ValueError("Demo map ayah counts are stale; run scripts/update_js_loaders.py")
    source_ayah_counts = verify_site_verses(manifest)
    numbering_differences = [
        f"{reading} surah {surah}: map={map_count}, text={text_count}"
        for reading, text_counts in source_ayah_counts.items()
        for surah, (map_count, text_count) in enumerate(
            zip(expected_ayah_counts[reading], text_counts), start=1
        )
        if map_count != text_count
    ]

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
        "114 surahs per map, and all Python data copies."
    )
    if numbering_differences:
        print("Warning: map and published reading ayah counts differ:")
        for difference in numbering_differences:
            print(f"  {difference}")


if __name__ == "__main__":
    main()
