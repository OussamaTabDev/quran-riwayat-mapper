"""Translate Quran ayah numbers between the riwayat included in this package."""

from functools import lru_cache
import json
from importlib.resources import files
import re
from typing import Any

_MAP_DIRECTORY = files(__package__).joinpath("maps")
_DIRECTIONS = tuple(
    sorted(
        f"{match.group(1)}-{match.group(2)}"
        for resource in _MAP_DIRECTORY.iterdir()
        if (match := re.fullmatch(r"([a-z]+)_([a-z]+)_map\.json", resource.name))
    )
)
_READINGS = tuple(sorted({reading for direction in _DIRECTIONS for reading in direction.split("-")}))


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
    direction = f"{source}-{target}"
    if direction not in _DIRECTIONS:
        raise ValueError(f"No map is packaged for {direction}.")
    return direction


@lru_cache(maxsize=None)
def get_ayah_map(source: str, target: str) -> dict[str, dict[str, list[int]]]:
    """Load the packaged map from ``source`` to ``target`` (cached)."""
    direction = _direction(source, target)
    filename = direction.replace("-", "_") + "_map.json"
    try:
        content = files(__package__).joinpath("maps", filename).read_text(encoding="utf-8")
    except FileNotFoundError as exc:
        raise ValueError(f"No map is packaged for {direction}.") from exc
    return json.loads(content)


def get_related_ayat(ayah_map: dict[str, Any], surah: int, ayah: int) -> list[int]:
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
        return {ayah: list(related) for ayah, related in ayah_map[str(surah_number)].items()}
    except KeyError as exc:
        raise ValueError(f"Surah {surah_number} is not present in this map.") from exc


def map_ayah(source: str, target: str, surah: int, ayah: int) -> dict[str, Any]:
    """Translate one ayah using map data bundled in this package."""
    direction = _direction(source, target)
    surah_number = _positive_integer(surah, "surah")
    ayah_number = _positive_integer(ayah, "ayah")
    if surah_number > 114:
        raise ValueError("surah must be between 1 and 114.")
    related = get_related_ayat(get_ayah_map(source, target), surah_number, ayah_number)
    source_name, target_name = direction.split("-", 1)
    return {"surah": surah_number, "ayah": ayah_number, "from": source_name, "to": target_name, "relatedAyat": related}


def map_ayat(source: str, target: str, surah: int, ayat: list[int]) -> list[dict[str, Any]]:
    """Translate multiple ayat in the same surah."""
    if not isinstance(ayat, list):
        raise TypeError("ayat must be a list of positive integers.")
    direction = _direction(source, target)
    surah_number = _positive_integer(surah, "surah")
    if surah_number > 114:
        raise ValueError("surah must be between 1 and 114.")
    ayah_map = get_ayah_map(source, target)
    return [{"ayah": _positive_integer(ayah, "ayah"), "relatedAyat": get_related_ayat(ayah_map, surah_number, ayah)} for ayah in ayat]


def create_ayah_mapper(ayah_map: dict[str, Any]) -> dict[str, Any]:
    """Create synchronous map_ayah and get_surah_map callables from a loaded map."""
    if not isinstance(ayah_map, dict):
        raise TypeError("ayah_map must be a loaded ayah map dictionary.")
    return {
        "map_ayah": lambda surah, ayah: get_related_ayat(ayah_map, surah, ayah),
        "get_surah_map": lambda surah: get_surah_map(ayah_map, surah),
    }


def create_mapper(source: str, target: str) -> dict[str, Any]:
    """Load a packaged map and return ready-to-use synchronous helpers."""
    return create_ayah_mapper(get_ayah_map(source, target))
