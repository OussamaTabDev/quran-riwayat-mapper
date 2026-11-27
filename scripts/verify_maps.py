#!/usr/bin/env python3
"""Verify every published riwaya map, inverse link, and packaged data copy."""

import itertools
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PACKAGE_DATA = ROOT / "quran_ayah_map"
READINGS = ("hafs", "warsh", "qaloon", "albazzi", "aldoori", "alsosi", "qumbul", "shouba")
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
    for source, target in itertools.permutations(READINGS, 2):
        filename = f"{source}_{target}_map.json"
        source_path = ROOT / filename
        package_path = PACKAGE_DATA / filename
        if not source_path.is_file() or not package_path.is_file():
            raise ValueError(f"Missing map or packaged data copy: {filename}")
        if source_path.read_bytes() != package_path.read_bytes():
            raise ValueError(f"Python package copy differs from public map: {filename}")
        directions[(source, target)] = read_map(source_path)

    entries_checked = links_checked = 0
    for (source, target), source_map in directions.items():
        reverse_map = directions[(target, source)]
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
        f"{links_checked} reversible links, 114 surahs per map, and all Python data copies."
    )


if __name__ == "__main__":
    main()
