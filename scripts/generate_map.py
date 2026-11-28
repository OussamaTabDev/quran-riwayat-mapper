#!/usr/bin/env python3
"""Generate bidirectional ayah-number maps for two riwaya text files."""

import argparse
import json
import re
import unicodedata
from difflib import SequenceMatcher
from pathlib import Path

PROJECT_DIR = Path(__file__).resolve().parents[1]
SOURCE_DIR = PROJECT_DIR / "data" / "source_texts"
MAP_DIR = PROJECT_DIR / "data" / "maps"
PYTHON_MAP_DIR = PROJECT_DIR / "quran_ayah_map" / "maps"
SOURCE_FILES = {
    "dourikisai": "douri_kisai",
    "ibndhakwan": "ibn_dhakwan",
    "ibnjammaz": "ibn_jammaz",
    "khalafhamzah": "khalaf_hamzah",
}
VERSE_MARKER = re.compile(r"\((\d+)\)")
ARABIC_CHUNK = re.compile(r"[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]+")
LETTER_TRANSLATION = {
    **{ord(char): ord("ا") for char in "أإآٱ"},
    ord("ى"): ord("ي"),
    ord("ے"): ord("ي"),
    ord("ة"): ord("ه"),
    ord("ؤ"): ord("و"),
    ord("ئ"): ord("ي"),
    ord("ک"): ord("ك"),
    ord("ی"): ord("ي"),
}


def normalize_word(word):
    # Dagger alif is a combining mark but represents an alif in these texts.
    word = word.replace("\u0670", "ا")
    # Ignore Quranic annotation signs such as the small waw used in the
    # Al-Bazzi text (e.g. خذوهۥ versus خذوه); they are not word letters.
    word = "".join(char for char in word if not 0x06D6 <= ord(char) <= 0x06ED)
    return "".join(
        char.translate(LETTER_TRANSLATION)
        for char in unicodedata.normalize("NFD", word)
        if unicodedata.category(char).startswith("L")
    )


def parse_surah(line, surah_number, riwaya):
    verses = []
    previous_end = 0
    for marker in VERSE_MARKER.finditer(line):
        words = ARABIC_CHUNK.findall(line[previous_end : marker.start()])
        verses.append(
            {
                "number": int(marker.group(1)),
                "tokens": [token for token in map(normalize_word, words) if token],
            }
        )
        previous_end = marker.end()

    # One source file is missing the final marker on surah 39; infer its
    # sequential ayah number from the complete text instead of dropping it.
    trailing_text = line[previous_end:]
    if trailing_text.strip():
        if not verses:
            raise ValueError(f"Surah {surah_number} ({riwaya}) has no verse markers")
        words = ARABIC_CHUNK.findall(trailing_text)
        verses.append(
            {
                "number": verses[-1]["number"] + 1,
                "tokens": [token for token in map(normalize_word, words) if token],
            }
        )

    numbers = [verse["number"] for verse in verses]
    if numbers != list(range(1, len(numbers) + 1)):
        raise ValueError(f"Surah {surah_number} ({riwaya}) has unexpected numbering")
    return verses



def make_maps(left_name, right_name):
    left_source = SOURCE_FILES.get(left_name, left_name)
    right_source = SOURCE_FILES.get(right_name, right_name)
    left_lines = (SOURCE_DIR / f"all_quran_{left_source}.txt").read_text(encoding="utf-8").splitlines()
    right_lines = (SOURCE_DIR / f"all_quran_{right_source}.txt").read_text(encoding="utf-8").splitlines()
    if len(left_lines) != 114 or len(right_lines) != 114:
        raise ValueError("Both source files must contain exactly 114 surah lines")

    left_to_right = {}
    right_to_left = {}
    totals = {"left_ayat": 0, "right_ayat": 0, "matched_words": 0, "words": 0}

    for surah_number, (left_line, right_line) in enumerate(zip(left_lines, right_lines), start=1):
        left_verses = parse_surah(left_line, surah_number, left_name)
        right_verses = parse_surah(right_line, surah_number, right_name)
        left_words = [word for verse in left_verses for word in verse["tokens"]]
        right_words = [word for verse in right_verses for word in verse["tokens"]]
        left_owners = [verse["number"] for verse in left_verses for _ in verse["tokens"]]
        right_owners = [verse["number"] for verse in right_verses for _ in verse["tokens"]]
        left_map = {str(verse["number"]): set() for verse in left_verses}
        right_map = {str(verse["number"]): set() for verse in right_verses}

        matched_words = 0
        matcher = SequenceMatcher(None, left_words, right_words, autojunk=False)
        for left_start, right_start, length in matcher.get_matching_blocks():
            matched_words += length
            for offset in range(length):
                left_ayah = left_owners[left_start + offset]
                right_ayah = right_owners[right_start + offset]
                left_map[str(left_ayah)].add(right_ayah)
                right_map[str(right_ayah)].add(left_ayah)

        empty_left = [ayah for ayah, related in left_map.items() if not related]
        empty_right = [ayah for ayah, related in right_map.items() if not related]
        if empty_left or empty_right:
            raise ValueError(
                f"Surah {surah_number} has ayat without a text match: "
                f"{left_name}={empty_left}, {right_name}={empty_right}"
            )

        left_to_right[str(surah_number)] = {
            ayah: sorted(related) for ayah, related in left_map.items()
        }
        right_to_left[str(surah_number)] = {
            ayah: sorted(related) for ayah, related in right_map.items()
        }
        totals["left_ayat"] += len(left_verses)
        totals["right_ayat"] += len(right_verses)
        totals["matched_words"] += matched_words
        totals["words"] += max(len(left_words), len(right_words))

    # Verify all recorded correspondences are reversible before writing files.
    for surah, left_ayat in left_to_right.items():
        for left_ayah, right_ayat in left_ayat.items():
            for right_ayah in right_ayat:
                if int(left_ayah) not in right_to_left[surah][str(right_ayah)]:
                    raise ValueError(f"Inverse map mismatch at surah {surah}, ayah {left_ayah}")

    MAP_DIR.mkdir(parents=True, exist_ok=True)
    PYTHON_MAP_DIR.mkdir(parents=True, exist_ok=True)
    left_file = SOURCE_FILES.get(left_name, left_name)
    right_file = SOURCE_FILES.get(right_name, right_name)
    left_path = MAP_DIR / f"{left_file}_{right_file}_map.json"
    right_path = MAP_DIR / f"{right_file}_{left_file}_map.json"
    left_json = json.dumps(left_to_right, ensure_ascii=False, indent=2) + "\n"
    right_json = json.dumps(right_to_left, ensure_ascii=False, indent=2) + "\n"
    left_path.write_text(left_json, encoding="utf-8")
    right_path.write_text(right_json, encoding="utf-8")
    (PYTHON_MAP_DIR / left_path.name).write_text(left_json, encoding="utf-8")
    (PYTHON_MAP_DIR / right_path.name).write_text(right_json, encoding="utf-8")
    return left_path, right_path, totals


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("left", help="first reading identifier (for example hafs)")
    parser.add_argument("right", help="second reading identifier (for example qaloon)")
    args = parser.parse_args()
    for name in (args.left, args.right):
        if not re.fullmatch(r"[a-z]+", name):
            parser.error("reading identifiers must use lowercase English letters")
        source_name = SOURCE_FILES.get(name, name)
        if not (SOURCE_DIR / f"all_quran_{source_name}.txt").is_file():
            parser.error(f"missing source file: data/source_texts/all_quran_{source_name}.txt")
    if args.left == args.right:
        parser.error("choose two different readings")

    left_path, right_path, totals = make_maps(args.left, args.right)
    print(f"Wrote {left_path.name} and {right_path.name}")
    print(f"Aligned 114 surahs ({totals['left_ayat']} {args.left} ayat, {totals['right_ayat']} {args.right} ayat)")
    print(f"Matched {totals['matched_words']} of {totals['words']} normalized words")


if __name__ == "__main__":
    main()
