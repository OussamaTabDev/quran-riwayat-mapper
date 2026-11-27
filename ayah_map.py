"""Translate Quran ayah numbers between the packaged riwayat.

The mapping JSON files are shipped as package data, so this works without the
HTTP server or a network connection.
"""

from functools import lru_cache
import json
from importlib.resources import files
from typing import Any

_READINGS = ("albazzi", "aldoori", "alsosi", "hafs", "qaloon", "qumbul", "shouba", "warsh")
_DIRECTIONS = tuple(
    f"{source}-{target}"
    for source in _READINGS
    for target in _READINGS
    if source != target
)


def get_available_readings() -> list[str]:
    """Return the reading identifiers included with the package."""
    return list(_READINGS)


def get_available_directions() -> list[str]:
    """Return every available conversion direction (for example, warsh-hafs)."""
    return list(_DIRECTIONS)


def _positive_integer(value: Any, label: str) -> int:
    if isinstance(value, bool):
        raise TypeError(f"{label} must be a positive integer.")
    try:
        number = int(value)
    except (TypeError, ValueError) as exc:
        raise TypeError(f"{label} must be a positive integer.") from exc
    if number != value or number < 1:
        raise TypeError(f"{label} must be a positive integer.")
    return number


def _direction(source: str, target: str) -> str:
    if not isinstance(source, str) or not isinstance(target, str):
        raise TypeError("source and target readings must be strings.")
    source, target = source.lower(), target.lower()
    if source not in _READINGS:
        raise ValueError(f"Unknown source reading {source!r}; available: {', '.join(_READINGS)}")
    if target not in _READINGS:
        raise ValueError(f"Unknown target reading {target!r}; available: {', '.join(_READINGS)}")
    if source == target:
        raise ValueError("Source and target readings must be different.")
    return f"{source}-{target}"


@lru_cache(maxsize=None)
def get_ayah_map(source: str, target: str) -> dict[str, dict[str, list[int]]]:
    """Load the packaged map from ``source`` to ``target`` (cached)."""
    direction = _direction(source, target)
    filename = direction.replace("-", "_") + "_map.json"
    try:
        content = files(__package__).joinpath(filename).read_text(encoding="utf-8")
    except FileNotFoundError as exc:
        raise ValueError(f"No map is packaged for {direction}.") from exc
    return json.loads(content)


def get_related_ayat(
    ayah_map: dict[str, Any], surah: int, ayah: int
) -> list[int]:
    """Get target ayah number(s) corresponding to one source ayah."""
    if not isinstance(ayah_map, dict):
        raise TypeError("ayah_map must be a loaded ayah map dictionary.")
    surah_number = _positive_integer(surah, "surah")
    ayah_number = _positive_integer(ayah, "ayah")
    if surah_number > 114:
        raise ValueError("surah must be between 1 and 114.")
    try:
        return list(ayah_map[str(surah_number)][str(ayah_number)])
    except KeyError as exc:
        raise ValueError(f"Ayah {surah_number}:{ayah_number} is not present in this map.") from exc


def get_surah_map(ayah_map: dict[str, Any], surah: int) -> dict[str, list[int]]:
    """Get all ayah correspondences for one surah."""
    if not isinstance(ayah_map, dict):
        raise TypeError("ayah_map must be a loaded ayah map dictionary.")
    surah_number = _positive_integer(surah, "surah")
    if surah_number > 114:
        raise ValueError("surah must be between 1 and 114.")
    try:
        return {
            ayah: list(related)
            for ayah, related in ayah_map[str(surah_number)].items()
        }
    except KeyError as exc:
        raise ValueError(f"Surah {surah_number} is not present in this map.") from exc


def map_ayah(source: str, target: str, surah: int, ayah: int) -> dict[str, Any]:
    """Translate a single ayah using the data bundled in the package."""
    direction = _direction(source, target)
    surah_number = _positive_integer(surah, "surah")
    ayah_number = _positive_integer(ayah, "ayah")
    if surah_number > 114:
        raise ValueError("surah must be between 1 and 114.")
    related = get_related_ayat(get_ayah_map(source, target), surah_number, ayah_number)
    return {
        "surah": surah_number,
        "ayah": ayah_number,
        "from": direction.split("-", 1)[0],
        "to": direction.split("-", 1)[1],
        "relatedAyat": related,
    }


def map_ayat(
    source: str, target: str, surah: int, ayat: list[int]
) -> list[dict[str, Any]]:
    """Translate several ayat in the same surah."""
    if not isinstance(ayat, list):
        raise TypeError("ayat must be a list of positive integers.")
    direction = _direction(source, target)
    surah_number = _positive_integer(surah, "surah")
    if surah_number > 114:
        raise ValueError("surah must be between 1 and 114.")
    ayah_map = get_ayah_map(source, target)
    return [
        {
            "ayah": _positive_integer(ayah, "ayah"),
            "relatedAyat": get_related_ayat(ayah_map, surah_number, ayah),
        }
        for ayah in ayat
    ]


def create_ayah_mapper(ayah_map: dict[str, Any]) -> dict[str, Any]:
    """Create synchronous mapping functions around a loaded map."""
    if not isinstance(ayah_map, dict):
        raise TypeError("ayah_map must be a loaded ayah map dictionary.")
    return {
        "map_ayah": lambda surah, ayah: get_related_ayat(ayah_map, surah, ayah),
        "get_surah_map": lambda surah: get_surah_map(ayah_map, surah),
    }


def create_mapper(source: str, target: str) -> dict[str, Any]:
    """Load a packaged map and return synchronous mapping functions."""
    return create_ayah_mapper(get_ayah_map(source, target))
