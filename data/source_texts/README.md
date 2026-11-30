# Local source text inputs

Files use one UTF-8 line per surah and parenthesized, sequential ayah markers, named `all_quran_<reading>.txt`.

## Provenance and accuracy warning

The eight files without a `provisional` prefix in this README (`hafs`, `warsh`, `qaloon`, `albazzi`, `qumbul`, `aldoori`, `alsosi`, `shouba`) were already present before the reconstruction work. They match the eight complete digital text editions included in the locally captured QIRAAT-OS SQLite database and pass the project parser.

The twelve newly created files — `hisham`, `ibn_dhakwan`, `khalaf_hamzah`, `khallad`, `harith`, `douri_kisai`, `wardan`, `ibn_jammaz`, `ruways`, `rawh`, `ishaq`, and `idris` — are **provisional Hafs-based composites, not full or verified Quran texts in those riwayat**. The app explicitly identifies these readings as `annotated_hafs` fallbacks. Its database contains many prose notes about pronunciation, stopping, and principles, but only a small number of structured direct word-form variants. A few clearly orthographic, exact-match curated changes were applied to the copied Hafs text; ambiguous/prose/pronunciation instructions were deliberately not inserted into the Quran text.

As a result, these composites mostly remain Hafs. Some are byte-for-byte equivalent to Hafs apart from formatting, and some have only one or two substitutions. They do not cover all reading differences, recitation rules, alternate forms, or the reading's own ayah numbering. Do **not** use them as scholarly sources, publish them as full texts of those readings, or rely on maps generated from them as authoritative.

A further source audit found a published project that provides page facsimiles for all twenty riwayat but explicitly withholds OCR text for the twelve extra readings: the text has not been proofread word by word, and its promotion checklist requires qualified reciter review against printed pages. This independently reinforces that automated extraction, matching, or structural checks are not sufficient to promote these composites. See [Quran-Tajweed-Engine source notes](https://github.com/TheAbubakrAbu/Quran-Tajweed-Engine/blob/main/sources/README.md) and its [staging review record](https://github.com/TheAbubakrAbu/Quran-Tajweed-Engine/blob/main/sources/Qiraat/_staging-riwayat/README.md). This is a research reference, not permission to copy or redistribute its materials.

Counts below describe the structured curated rows that were considered and literal substitutions applied; they are not a completeness score:

| Reading | Curated variant rows examined | Literal substitutions applied |
| --- | ---: | ---: |
| hisham | 5 | 1 |
| ibn_dhakwan | 2 | 1 |
| khalaf_hamzah | 4 | 1 |
| khallad | 4 | 1 |
| harith | 2 | 0 |
| douri_kisai | 2 | 0 |
| wardan | 5 | 2 |
| ibn_jammaz | 4 | 2 |
| ruways | 5 | 1 |
| rawh | 3 | 0 |
| ishaq | 1 | 0 |
| idris | 1 | 0 |

The derived files preserve the app's Hafs-base verse numbering (6,236 ayahs). Other riwayat can number ayahs differently, so those counts are not evidence of correct numbering.

## Parsing / map generation

The format follows this project's parser. To generate exploratory pair maps, run from `demo/`:

```sh
python3 scripts/generate_map.py <first-reading> <second-reading>
```

The generator checks verse markers and text alignment, but a successful alignment only shows normalized word matching; it does **not** validate a riwaya or establish religious correctness. These provisional composites should not be used to produce publishable maps. Obtain independently verified full texts, provenance, and reuse rights before treating them as source inputs.

The text inputs are Git-ignored (`data/source_texts/*.txt`).
