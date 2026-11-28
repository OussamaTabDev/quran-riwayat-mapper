#!/usr/bin/env python3
"""Regenerate the JavaScript lazy-import table from canonical map files."""

import json
import re
from pathlib import Path

PROJECT_DIR = Path(__file__).resolve().parents[1]
MAP_DIR = PROJECT_DIR / "data" / "maps"
ENTRY = PROJECT_DIR / "javascript" / "index.js"
START = "// MAP_LOADERS_START\n"
END = "// MAP_LOADERS_END"
TYPE_START = "// MAP_READINGS_START\n"
TYPE_END = "// MAP_READINGS_END"
PYTHON_READINGS_START = "# MAP_READINGS_LIST_START\n"
PYTHON_READINGS_END = "# MAP_READINGS_LIST_END"
PYTHON_MAPS_START = "# MAP_DIRECTIONS_START\n"
PYTHON_MAPS_END = "# MAP_DIRECTIONS_END"


MAP_PATTERN = re.compile(r"(.+)_map\.json")
READINGS_START = "// MAP_READINGS_LIST_START\n"
READINGS_END = "// MAP_READINGS_LIST_END"


SOURCE_FILE_MAP = {
    "dourikisai": "douri_kisai",
    "ibndhakwan": "ibn_dhakwan",
    "ibnjammaz": "ibn_jammaz",
    "khalafhamzah": "khalaf_hamzah",
}
READING_FILES = {
    "albazzi", "aldoori", "alsosi", "douri_kisai", "hafs", "harith", "hisham",
    "ibn_dhakwan", "ibn_jammaz", "idris", "ishaq", "khalaf_hamzah", "khallad",
    "qaloon", "qumbul", "rawh", "ruways", "shouba", "wardan", "warsh",
}
PUBLIC_ID = {filename: reading for reading, filename in SOURCE_FILE_MAP.items()}


def map_readings(filename):
    match = MAP_PATTERN.fullmatch(filename)
    if not match:
        raise ValueError(f"Unexpected map filename: {filename}")
    stem = match.group(1)
    candidates = [
        (source, target)
        for source in READING_FILES
        for target in READING_FILES
        if source != target and stem == f"{source}_{target}"
    ]
    if len(candidates) != 1:
        raise ValueError(f"Unexpected or ambiguous map filename: {filename}")
    source, target = candidates[0]
    return PUBLIC_ID.get(source, source), PUBLIC_ID.get(target, target)


def create_block():
    files = sorted(MAP_DIR.glob("*_map.json"))
    directions = []
    for path in files:
        source, target = map_readings(path.name)
        directions.append((f"{source}-{target}", path.name))
    lines = ["const mapLoaders = {\n"]
    for direction, filename in directions:
        lines.append(
            f"  '{direction}': () => import('../data/maps/{filename}', "
            "{ with: { type: 'json' } }),\n"
        )
    lines.append("};")
    return "".join(lines)


def main():
    files = sorted(MAP_DIR.glob("*_map.json"))
    directions = [list(map_readings(path.name)) for path in files]
    readings = sorted({reading for direction in directions for reading in direction})
    public_to_file = SOURCE_FILE_MAP
    content = ENTRY.read_text(encoding="utf-8")
    start_index = content.index(START) + len(START)
    end_index = content.index(END, start_index)
    content = content[:start_index] + create_block() + content[end_index:]

    reading_declaration = "const readings = Object.freeze([" + ", ".join(
        json.dumps(reading) for reading in readings
    ) + "]);"
    reading_start = content.index(READINGS_START) + len(READINGS_START)
    reading_end = content.index(READINGS_END, reading_start)
    content = content[:reading_start] + reading_declaration + content[reading_end:]
    ENTRY.write_text(content, encoding="utf-8")

    declarations = "export type Reading =\n" + "".join(
        f"  | '{reading}'\n" for reading in readings
    ) + ";"
    type_content = (PROJECT_DIR / "javascript" / "index.d.ts").read_text(encoding="utf-8")
    type_start = type_content.index(TYPE_START) + len(TYPE_START)
    type_end = type_content.index(TYPE_END, type_start)
    type_content = type_content[:type_start] + declarations + type_content[type_end:]
    (PROJECT_DIR / "javascript" / "index.d.ts").write_text(type_content, encoding="utf-8")

    python_entry = PROJECT_DIR / "quran_ayah_map" / "__init__.py"
    python_content = python_entry.read_text(encoding="utf-8")
    python_start = python_content.index(PYTHON_READINGS_START) + len(PYTHON_READINGS_START)
    python_end = python_content.index(PYTHON_READINGS_END, python_start)
    reading_tuple = "_READINGS = " + repr(tuple(readings)) + "\n"
    python_content = python_content[:python_start] + reading_tuple + python_content[python_end:]
    python_directions = "_DIRECTIONS = " + repr(tuple(sorted(f"{source}-{target}" for source, target in directions))) + "\n"
    directions_start = python_content.index(PYTHON_MAPS_START) + len(PYTHON_MAPS_START)
    directions_end = python_content.index(PYTHON_MAPS_END, directions_start)
    python_content = python_content[:directions_start] + python_directions + python_content[directions_end:]
    python_entry.write_text(python_content, encoding="utf-8")

    ayah_counts = {}
    for reading in readings:
        map_path = next(
            (
                MAP_DIR / f"{public_to_file.get(source, source)}_{public_to_file.get(target, target)}_map.json"
                for source, target in directions
                if source == reading and target != reading
            ),
            None,
        )
        if map_path is None:
            raise ValueError(f"No map found for reading {reading}")
        reading_map = json.loads(map_path.read_text(encoding="utf-8"))
        ayah_counts[reading] = [len(reading_map[str(surah)]) for surah in range(1, 115)]

    manifest_path = PROJECT_DIR / "site" / "assets" / "maps.json"
    manifest_path.parent.mkdir(parents=True, exist_ok=True)
    verse_manifest_path = PROJECT_DIR / "site" / "assets" / "verses" / "source-manifest.json"
    verse_manifest = json.loads(verse_manifest_path.read_text(encoding="utf-8"))
    verse_readings = sorted(
        path.stem
        for path in (PROJECT_DIR / "site" / "assets" / "verses").glob("*.json")
        if path.stem != "source-manifest"
    )
    if sorted(verse_manifest.get("readings", {})) != verse_readings:
        raise ValueError("Preview verse files and provenance manifest do not match")
    manifest = {
        "readings": readings,
        "directions": sorted(f"{source}-{target}" for source, target in directions),
        "ayahCounts": ayah_counts,
        "verseReadings": sorted(
            path.stem
            for path in (PROJECT_DIR / "site" / "assets" / "verses").glob("*.json")
            if path.stem != "source-manifest"
        ),
    }
    manifest_path.write_text(
        json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )
    print(f"Updated JavaScript loaders, types, and demo manifest for {len(readings)} readings ({len(files)} map files).")


if __name__ == "__main__":
    main()
