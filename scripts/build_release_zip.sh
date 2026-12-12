#!/usr/bin/env bash
# Build the downloadable release ZIP (ai-job-search-spain-freever-<version>.zip).
#
# Usage: bash scripts/build_release_zip.sh <version> [output-dir]
#   version     tag-like version, e.g. v2026.12.12-cursos-sepe (leading v optional)
#   output-dir  where the ZIP is written (default: dist/)
#
# Contents: every tracked file (plus untracked, non-ignored files, so a
# pre-commit local build matches the release), minus node_modules,
# __pycache__, dist/ and any *.zip (a release never contains another release).
set -euo pipefail

VERSION="${1:?Uso: build_release_zip.sh <version> [output-dir]}"
VERSION="${VERSION#v}"
OUT_DIR="${2:-dist}"
OUT_FILE="${OUT_DIR}/ai-job-search-spain-freever-${VERSION}.zip"

mkdir -p "${OUT_DIR}"
rm -f "${OUT_FILE}"

# File names in this repo contain no spaces or newlines; a line list is safe.
git ls-files -co --exclude-standard \
  | grep -vE '\.zip$|(^|/)node_modules/|(^|/)__pycache__/|^dist/' \
  | xargs -r zip -q "${OUT_FILE}"

printf '[ok] %s (%s bytes)\n' "${OUT_FILE}" "$(stat -c%s "${OUT_FILE}")"
unzip -l "${OUT_FILE}" | tail -n 3
