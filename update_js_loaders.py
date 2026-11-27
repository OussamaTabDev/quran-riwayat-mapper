#!/usr/bin/env python3
"""Regenerate the JavaScript lazy-import table from available map files."""

from pathlib import Path

ROOT = Path(__file__).resolve().parent
ENTRY = ROOT / "index.js"
START = "// MAP_LOADERS_START\n"
END = "// MAP_LOADERS_END"


def create_block():
    files = sorted(ROOT.glob("*_map.json"))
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
            f"  '{direction}': () => import('./{filename}', "
            "{ with: { type: 'json' } }),\n"
        )
    lines.append("};")
    return "".join(lines)


def main():
    content = ENTRY.read_text(encoding="utf-8")
    start_index = content.index(START) + len(START)
    end_index = content.index(END, start_index)
    content = content[:start_index] + create_block() + content[end_index:]
    ENTRY.write_text(content, encoding="utf-8")
    print(f"Updated JavaScript map loaders for {len(list(ROOT.glob('*_map.json')))} map files.")


if __name__ == "__main__":
    main()
