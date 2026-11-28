"""Translate Quran ayah numbers between the riwayat included in this package."""

import json
from functools import lru_cache
from importlib.resources import files
from typing import Any

_MAP_DIRECTORY = files(__package__).joinpath("maps")
_SOURCE_FILES = {
    "dourikisai": "douri_kisai",
    "ibndhakwan": "ibn_dhakwan",
    "ibnjammaz": "ibn_jammaz",
    "khalafhamzah": "khalaf_hamzah",
}
# MAP_DIRECTIONS_START
_DIRECTIONS = ('albazzi-aldoori', 'albazzi-alsosi', 'albazzi-dourikisai', 'albazzi-hafs', 'albazzi-harith', 'albazzi-hisham', 'albazzi-ibndhakwan', 'albazzi-ibnjammaz', 'albazzi-idris', 'albazzi-ishaq', 'albazzi-khalafhamzah', 'albazzi-khallad', 'albazzi-qaloon', 'albazzi-qumbul', 'albazzi-rawh', 'albazzi-ruways', 'albazzi-shouba', 'albazzi-wardan', 'albazzi-warsh', 'aldoori-albazzi', 'aldoori-alsosi', 'aldoori-dourikisai', 'aldoori-hafs', 'aldoori-harith', 'aldoori-hisham', 'aldoori-ibndhakwan', 'aldoori-ibnjammaz', 'aldoori-idris', 'aldoori-ishaq', 'aldoori-khalafhamzah', 'aldoori-khallad', 'aldoori-qaloon', 'aldoori-qumbul', 'aldoori-rawh', 'aldoori-ruways', 'aldoori-shouba', 'aldoori-wardan', 'aldoori-warsh', 'alsosi-albazzi', 'alsosi-aldoori', 'alsosi-dourikisai', 'alsosi-hafs', 'alsosi-harith', 'alsosi-hisham', 'alsosi-ibndhakwan', 'alsosi-ibnjammaz', 'alsosi-idris', 'alsosi-ishaq', 'alsosi-khalafhamzah', 'alsosi-khallad', 'alsosi-qaloon', 'alsosi-qumbul', 'alsosi-rawh', 'alsosi-ruways', 'alsosi-shouba', 'alsosi-wardan', 'alsosi-warsh', 'dourikisai-albazzi', 'dourikisai-aldoori', 'dourikisai-alsosi', 'dourikisai-hafs', 'dourikisai-harith', 'dourikisai-hisham', 'dourikisai-ibndhakwan', 'dourikisai-ibnjammaz', 'dourikisai-idris', 'dourikisai-ishaq', 'dourikisai-khalafhamzah', 'dourikisai-khallad', 'dourikisai-qaloon', 'dourikisai-qumbul', 'dourikisai-rawh', 'dourikisai-ruways', 'dourikisai-shouba', 'dourikisai-wardan', 'dourikisai-warsh', 'hafs-albazzi', 'hafs-aldoori', 'hafs-alsosi', 'hafs-dourikisai', 'hafs-harith', 'hafs-hisham', 'hafs-ibndhakwan', 'hafs-ibnjammaz', 'hafs-idris', 'hafs-ishaq', 'hafs-khalafhamzah', 'hafs-khallad', 'hafs-qaloon', 'hafs-qumbul', 'hafs-rawh', 'hafs-ruways', 'hafs-shouba', 'hafs-wardan', 'hafs-warsh', 'harith-albazzi', 'harith-aldoori', 'harith-alsosi', 'harith-dourikisai', 'harith-hafs', 'harith-hisham', 'harith-ibndhakwan', 'harith-ibnjammaz', 'harith-idris', 'harith-ishaq', 'harith-khalafhamzah', 'harith-khallad', 'harith-qaloon', 'harith-qumbul', 'harith-rawh', 'harith-ruways', 'harith-shouba', 'harith-wardan', 'harith-warsh', 'hisham-albazzi', 'hisham-aldoori', 'hisham-alsosi', 'hisham-dourikisai', 'hisham-hafs', 'hisham-harith', 'hisham-ibndhakwan', 'hisham-ibnjammaz', 'hisham-idris', 'hisham-ishaq', 'hisham-khalafhamzah', 'hisham-khallad', 'hisham-qaloon', 'hisham-qumbul', 'hisham-rawh', 'hisham-ruways', 'hisham-shouba', 'hisham-wardan', 'hisham-warsh', 'ibndhakwan-albazzi', 'ibndhakwan-aldoori', 'ibndhakwan-alsosi', 'ibndhakwan-dourikisai', 'ibndhakwan-hafs', 'ibndhakwan-harith', 'ibndhakwan-hisham', 'ibndhakwan-ibnjammaz', 'ibndhakwan-idris', 'ibndhakwan-ishaq', 'ibndhakwan-khalafhamzah', 'ibndhakwan-khallad', 'ibndhakwan-qaloon', 'ibndhakwan-qumbul', 'ibndhakwan-rawh', 'ibndhakwan-ruways', 'ibndhakwan-shouba', 'ibndhakwan-wardan', 'ibndhakwan-warsh', 'ibnjammaz-albazzi', 'ibnjammaz-aldoori', 'ibnjammaz-alsosi', 'ibnjammaz-dourikisai', 'ibnjammaz-hafs', 'ibnjammaz-harith', 'ibnjammaz-hisham', 'ibnjammaz-ibndhakwan', 'ibnjammaz-idris', 'ibnjammaz-ishaq', 'ibnjammaz-khalafhamzah', 'ibnjammaz-khallad', 'ibnjammaz-qaloon', 'ibnjammaz-qumbul', 'ibnjammaz-rawh', 'ibnjammaz-ruways', 'ibnjammaz-shouba', 'ibnjammaz-wardan', 'ibnjammaz-warsh', 'idris-albazzi', 'idris-aldoori', 'idris-alsosi', 'idris-dourikisai', 'idris-hafs', 'idris-harith', 'idris-hisham', 'idris-ibndhakwan', 'idris-ibnjammaz', 'idris-ishaq', 'idris-khalafhamzah', 'idris-khallad', 'idris-qaloon', 'idris-qumbul', 'idris-rawh', 'idris-ruways', 'idris-shouba', 'idris-wardan', 'idris-warsh', 'ishaq-albazzi', 'ishaq-aldoori', 'ishaq-alsosi', 'ishaq-dourikisai', 'ishaq-hafs', 'ishaq-harith', 'ishaq-hisham', 'ishaq-ibndhakwan', 'ishaq-ibnjammaz', 'ishaq-idris', 'ishaq-khalafhamzah', 'ishaq-khallad', 'ishaq-qaloon', 'ishaq-qumbul', 'ishaq-rawh', 'ishaq-ruways', 'ishaq-shouba', 'ishaq-wardan', 'ishaq-warsh', 'khalafhamzah-albazzi', 'khalafhamzah-aldoori', 'khalafhamzah-alsosi', 'khalafhamzah-dourikisai', 'khalafhamzah-hafs', 'khalafhamzah-harith', 'khalafhamzah-hisham', 'khalafhamzah-ibndhakwan', 'khalafhamzah-ibnjammaz', 'khalafhamzah-idris', 'khalafhamzah-ishaq', 'khalafhamzah-khallad', 'khalafhamzah-qaloon', 'khalafhamzah-qumbul', 'khalafhamzah-rawh', 'khalafhamzah-ruways', 'khalafhamzah-shouba', 'khalafhamzah-wardan', 'khalafhamzah-warsh', 'khallad-albazzi', 'khallad-aldoori', 'khallad-alsosi', 'khallad-dourikisai', 'khallad-hafs', 'khallad-harith', 'khallad-hisham', 'khallad-ibndhakwan', 'khallad-ibnjammaz', 'khallad-idris', 'khallad-ishaq', 'khallad-khalafhamzah', 'khallad-qaloon', 'khallad-qumbul', 'khallad-rawh', 'khallad-ruways', 'khallad-shouba', 'khallad-wardan', 'khallad-warsh', 'qaloon-albazzi', 'qaloon-aldoori', 'qaloon-alsosi', 'qaloon-dourikisai', 'qaloon-hafs', 'qaloon-harith', 'qaloon-hisham', 'qaloon-ibndhakwan', 'qaloon-ibnjammaz', 'qaloon-idris', 'qaloon-ishaq', 'qaloon-khalafhamzah', 'qaloon-khallad', 'qaloon-qumbul', 'qaloon-rawh', 'qaloon-ruways', 'qaloon-shouba', 'qaloon-wardan', 'qaloon-warsh', 'qumbul-albazzi', 'qumbul-aldoori', 'qumbul-alsosi', 'qumbul-dourikisai', 'qumbul-hafs', 'qumbul-harith', 'qumbul-hisham', 'qumbul-ibndhakwan', 'qumbul-ibnjammaz', 'qumbul-idris', 'qumbul-ishaq', 'qumbul-khalafhamzah', 'qumbul-khallad', 'qumbul-qaloon', 'qumbul-rawh', 'qumbul-ruways', 'qumbul-shouba', 'qumbul-wardan', 'qumbul-warsh', 'rawh-albazzi', 'rawh-aldoori', 'rawh-alsosi', 'rawh-dourikisai', 'rawh-hafs', 'rawh-harith', 'rawh-hisham', 'rawh-ibndhakwan', 'rawh-ibnjammaz', 'rawh-idris', 'rawh-ishaq', 'rawh-khalafhamzah', 'rawh-khallad', 'rawh-qaloon', 'rawh-qumbul', 'rawh-ruways', 'rawh-shouba', 'rawh-wardan', 'rawh-warsh', 'ruways-albazzi', 'ruways-aldoori', 'ruways-alsosi', 'ruways-dourikisai', 'ruways-hafs', 'ruways-harith', 'ruways-hisham', 'ruways-ibndhakwan', 'ruways-ibnjammaz', 'ruways-idris', 'ruways-ishaq', 'ruways-khalafhamzah', 'ruways-khallad', 'ruways-qaloon', 'ruways-qumbul', 'ruways-rawh', 'ruways-shouba', 'ruways-wardan', 'ruways-warsh', 'shouba-albazzi', 'shouba-aldoori', 'shouba-alsosi', 'shouba-dourikisai', 'shouba-hafs', 'shouba-harith', 'shouba-hisham', 'shouba-ibndhakwan', 'shouba-ibnjammaz', 'shouba-idris', 'shouba-ishaq', 'shouba-khalafhamzah', 'shouba-khallad', 'shouba-qaloon', 'shouba-qumbul', 'shouba-rawh', 'shouba-ruways', 'shouba-wardan', 'shouba-warsh', 'wardan-albazzi', 'wardan-aldoori', 'wardan-alsosi', 'wardan-dourikisai', 'wardan-hafs', 'wardan-harith', 'wardan-hisham', 'wardan-ibndhakwan', 'wardan-ibnjammaz', 'wardan-idris', 'wardan-ishaq', 'wardan-khalafhamzah', 'wardan-khallad', 'wardan-qaloon', 'wardan-qumbul', 'wardan-rawh', 'wardan-ruways', 'wardan-shouba', 'wardan-warsh', 'warsh-albazzi', 'warsh-aldoori', 'warsh-alsosi', 'warsh-dourikisai', 'warsh-hafs', 'warsh-harith', 'warsh-hisham', 'warsh-ibndhakwan', 'warsh-ibnjammaz', 'warsh-idris', 'warsh-ishaq', 'warsh-khalafhamzah', 'warsh-khallad', 'warsh-qaloon', 'warsh-qumbul', 'warsh-rawh', 'warsh-ruways', 'warsh-shouba', 'warsh-wardan')
# MAP_DIRECTIONS_END
# MAP_READINGS_LIST_START
_READINGS = ('albazzi', 'aldoori', 'alsosi', 'dourikisai', 'hafs', 'harith', 'hisham', 'ibndhakwan', 'ibnjammaz', 'idris', 'ishaq', 'khalafhamzah', 'khallad', 'qaloon', 'qumbul', 'rawh', 'ruways', 'shouba', 'wardan', 'warsh')
# MAP_READINGS_LIST_END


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
    source, target = source.lower(), target.lower()
    source_file = _SOURCE_FILES.get(source, source)
    target_file = _SOURCE_FILES.get(target, target)
    filename = f"{source_file}_{target_file}_map.json"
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
    return {
        "surah": surah_number,
        "ayah": ayah_number,
        "from": source.lower(),
        "to": target.lower(),
        "relatedAyat": related,
    }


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
