# Canonical mapping data

This directory is the single source of truth for generated map JSON. Each file maps one direction and is named `<source>_<target>_map.json` (for example, `hafs_warsh_map.json`). Keep both directions for every pair. The generator mirrors map files into `quran_ayah_map/maps/` for Python package resources; `npm run verify:maps` checks these copies, inverse links, map completeness, and JavaScript imports.
