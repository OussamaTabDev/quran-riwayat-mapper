# Local source text inputs

Place one UTF-8 text file per reading in this folder, named exactly:

```text
all_quran_<reading>.txt
```

For example: `all_quran_hafs.txt`, `all_quran_warsh.txt`, or `all_quran_qaloon.txt`.

These text inputs are intentionally ignored by Git. Verify source provenance, rights, formatting, and verse markers before using them to generate map data. Generate a pair from the project root:

```sh
python3 scripts/generate_map.py <first-reading> <second-reading>
```
