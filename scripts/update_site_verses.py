#!/usr/bin/env python3
"""Fetch the pinned KFGQPC reading texts and matching web fonts for the demo."""

import collections
import hashlib
import json
import urllib.request
from pathlib import Path

PROJECT_DIR = Path(__file__).resolve().parents[1]
SITE_DIR = PROJECT_DIR / "site" / "assets"
SOURCE_BASE = (
    "https://raw.githubusercontent.com/thetruetruth/quran-data-kfgqpc/"
    "281dbbe8eed1370daa5a023b6cd81655cbfd6473/"
)
# Only readings with published, licensed text editions and matching fonts are shipped to the public demo.
# New local source composites stay private and must not be copied into Pages assets.
READINGS = {
    "hafs": ("hafs/data/hafsData_v18.json", "sora", None),
    "warsh": ("warsh/data/warshData_v10.json", "sura_no", "warsh/font/warsh.10.woff2"),
    "qaloon": ("qaloon/data/QaloonData_v10.json", "sura_no", "qaloon/font/qaloon.10.woff2"),
    "albazzi": ("bazzi/data/BazziData_v07.json", "sura_no", "bazzi/font/bazzi.7.woff2"),
    "aldoori": ("doori/data/DooriData_v09.json", "sura_no", "doori/font/doori.9.woff2"),
    "alsosi": ("soosi/data/SoosiData09.json", "sura_no", "soosi/font/soosi.9.woff2"),
    "qumbul": ("qumbul/data/QumbulData_v07.json", "sura_no", "qumbul/font/qumbul.7.woff2"),
    "shouba": ("shouba/data/ShoubaData08.json", "sura_no", "shouba/font/shouba.8.woff2"),
}


def download(path):
    request = urllib.request.Request(
        SOURCE_BASE + path,
        headers={"User-Agent": "quran-riwayat-mapper-demo/1.0"},
    )
    with urllib.request.urlopen(request, timeout=60) as response:
        return response.read()


def main():
    verse_dir = SITE_DIR / "verses"
    font_dir = SITE_DIR / "fonts" / "riwayat"
    verse_dir.mkdir(parents=True, exist_ok=True)
    font_dir.mkdir(parents=True, exist_ok=True)

    source_manifest = {
        "repository": "https://github.com/thetruetruth/quran-data-kfgqpc",
        "revision": "281dbbe8eed1370daa5a023b6cd81655cbfd6473",
        "generatedFrom": "unmodified upstream aya_text fields and font files",
        "refresh": "npm run update:site-verses",
        "readings": {},
    }
    for reading, (data_path, surah_key, font_path) in READINGS.items():
        data_bytes = download(data_path)
        records = json.loads(data_bytes)
        source_manifest["readings"][reading] = {
            "data": data_path,
            "dataSha256": hashlib.sha256(data_bytes).hexdigest(),
            "sourceType": "pinned-upstream-edition",
        }
        grouped = collections.defaultdict(dict)
        for record in records:
            surah = int(record[surah_key])
            ayah = int(record["aya_no"])
            if surah not in range(1, 115) or ayah < 1:
                raise ValueError(f"Invalid ayah reference in {reading}: {surah}:{ayah}")
            if ayah in grouped[surah]:
                raise ValueError(f"Duplicate ayah in {reading}: {surah}:{ayah}")
            text = record.get("aya_text")
            if not isinstance(text, str) or not text.strip():
                raise ValueError(f"Missing ayah text in {reading}: {surah}:{ayah}")
            grouped[surah][ayah] = text

        if set(grouped) != set(range(1, 115)):
            raise ValueError(f"{reading} source does not contain all 114 surahs")
        surahs = {}
        for surah in range(1, 115):
            verses = grouped[surah]
            if sorted(verses) != list(range(1, len(verses) + 1)):
                raise ValueError(f"Non-sequential ayah numbers in {reading}, surah {surah}")
            surahs[str(surah)] = [verses[number] for number in range(1, len(verses) + 1)]

        payload = {"reading": reading, "surahs": surahs}
        output = verse_dir / f"{reading}.json"
        output.write_text(
            json.dumps(payload, ensure_ascii=False, separators=(",", ":")) + "\n",
            encoding="utf-8",
        )
        source_manifest["readings"][reading]["previewSha256"] = hashlib.sha256(
            output.read_bytes()
        ).hexdigest()
        print(f"Wrote {output.relative_to(PROJECT_DIR)} ({len(records)} ayat)")

        if font_path:
            font_bytes = download(font_path)
            font_output = font_dir / f"{reading}.woff2"
            font_output.write_bytes(font_bytes)
            source_manifest["readings"][reading]["font"] = font_path
            source_manifest["readings"][reading]["fontSha256"] = hashlib.sha256(font_bytes).hexdigest()
            print(f"Fetched unmodified font {font_output.relative_to(PROJECT_DIR)}")
        else:
            original_font = SITE_DIR / "fonts" / "original-hafs.woff"
            source_manifest["readings"][reading]["font"] = "provided-surahquran-original-hafs.woff"
            source_manifest["readings"][reading]["fontSha256"] = hashlib.sha256(original_font.read_bytes()).hexdigest()

    manifest_path = verse_dir / "source-manifest.json"
    manifest_path.write_text(
        json.dumps(source_manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )
    print(f"Wrote source checksums to {manifest_path.relative_to(PROJECT_DIR)}")


if __name__ == "__main__":
    main()
