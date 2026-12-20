#!/usr/bin/env bash
#
# cv.sh — regenerate cv.md and cv.pdf from cv.yaml.
#
# Usage:
#   ./cv.sh                     # all variants (any dir with cv.yaml)
#   ./cv.sh academic            # one variant
#   ./cv.sh industry/data-science --pdf   # nested variant, PDF only
#   ./cv.sh -t <name>           # override template (default: custom/mit)
#
set -euo pipefail

CV_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "$CV_DIR/.." && pwd)"
DO_MD=1
DO_PDF=1
TEMPLATE="custom/mit"
VARIANTS=()

while [[ $# -gt 0 ]]; do
  case "$1" in
    --pdf) DO_MD=0 ;;
    --md) DO_PDF=0 ;;
    -t|--template) TEMPLATE="$2"; shift ;;
    all) VARIANTS=(all) ;;
    -*) echo "unknown arg: $1" >&2; exit 1 ;;
    *) VARIANTS+=("$1") ;;
  esac
  shift
done

all_variants() {
  find "$CV_DIR" -name cv.yaml -not -path "*/jobs/*" \
    | sed "s|$CV_DIR/||; s|/cv.yaml$||" | sort
}

if [[ ${#VARIANTS[@]} -eq 0 || " ${VARIANTS[*]} " == *" all "* ]]; then
  VARIANTS=($(all_variants))
fi

# Prefer an installed `open-cv` binary; fall back to cargo run from the repo.
if command -v open-cv >/dev/null 2>&1; then
  run_cv() { open-cv "$@"; }
else
  run_cv() { cargo run -q -p open-cv-cli --manifest-path "$REPO_ROOT/Cargo.toml" -- "$@"; }
fi

for variant in "${VARIANTS[@]}"; do
  dir="$CV_DIR/$variant"
  [[ -f "$dir/cv.yaml" ]] || { echo "skip $variant: no cv.yaml"; continue; }
  tpl="$TEMPLATE"

  cd "$dir"
  run_cv validate cv.yaml
  [[ $DO_MD -eq 1 ]] && run_cv md -i cv.yaml -o cv.md
  [[ $DO_PDF -eq 1 ]] && run_cv pdf -i cv.yaml -o cv.pdf -t "$tpl"
  echo "done → $variant/cv.md / $variant/cv.pdf ($tpl)"
done
