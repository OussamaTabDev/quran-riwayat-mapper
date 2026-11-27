#!/usr/bin/env python3
"""Regenerate the JavaScript lazy-import table from canonical map files."""

from pathlib import Path

PROJECT_DIR = Path(__file__).resolve().parents[1]
MAP_DIR = PROJECT_DIR / "data" / "maps"
ENTRY = PROJECT_DIR / "javascript" / "index.js"
START = "// MAP_LOADERS_START\n"
END = "// MAP_LOADERS_END"
TYPE_START = "// MAP_READINGS_START\n"
TYPE_END = "// MAP_READINGS_END"


def create_block():
    files = sorted(MAP_DIR.glob("*_map.json"))
    directions = []
    for path in files:
        stem = path.name.removesuffix("_map.json")
        if "_" not in stem:
            continue
        source, target = stem.split("_", 1)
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
    directions = [
        path.name.removesuffix("_map.json").split("_", 1)
        for path in files
        if "_" in path.name.removesuffix("_map.json")
    ]
    readings = sorted({reading for direction in directions for reading in direction})
    content = ENTRY.read_text(encoding="utf-8")
    start_index = content.index(START) + len(START)
    end_index = content.index(END, start_index)
    content = content[:start_index] + create_block() + content[end_index:]
    ENTRY.write_text(content, encoding="utf-8")

    declarations = "export type Reading =\n" + "".join(
        f"  | '{reading}'\n" for reading in readings
    ) + ";"
    type_content = (PROJECT_DIR / "javascript" / "index.d.ts").read_text(encoding="utf-8")
    type_start = type_content.index(TYPE_START) + len(TYPE_START)
    type_end = type_content.index(TYPE_END, type_start)
    type_content = type_content[:type_start] + declarations + type_content[type_end:]
    (PROJECT_DIR / "javascript" / "index.d.ts").write_text(type_content, encoding="utf-8")
    print(f"Updated JavaScript loaders and types for {len(readings)} readings ({len(files)} map files).")


if __name__ == "__main__":
    main()
