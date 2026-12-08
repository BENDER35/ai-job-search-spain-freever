#!/usr/bin/env bash
# Termux CLI para ai-job-search-spain-freever
# Uso: bash termux/ai-job-search-spain-freever.sh [--install|--list|--run N] [argumentos...]
set -uo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT"
if [[ "${1:-}" == "--install" ]]; then
  pkg install -y python git 2>/dev/null || true
  echo "Dependencias básicas instaladas."
  exit 0
fi
mapfile -t CANDS < <(
  find . -maxdepth 1 -type f \( -name '*.py' -o -name '*.sh' \) \
    ! -name 'mirror*' ! -name 'verify*' ! -name 'setup.py' ! -name 'uninstall.py' -printf '%f\n' 2>/dev/null | sort
)
if [[ ${#CANDS[@]} -eq 0 ]]; then
  echo "No se encontraron programas ejecutables." >&2
  exit 1
fi
if [[ "${1:-}" == "--list" ]]; then printf '%s\n' "${CANDS[@]}"; exit 0; fi
CHOICE=""
if [[ "${1:-}" == "--run" ]]; then
  CHOICE="${2:-}"; shift 2 || true
else
  echo "== ai-job-search-spain-freever =="
  i=1
  for c in "${CANDS[@]}"; do printf '%2d) %s\n' "$i" "$c"; i=$((i+1)); done
  read -r -p "Elige [1-${#CANDS[@]}]: " CHOICE
fi
if ! [[ "$CHOICE" =~ ^[0-9]+$ ]] || (( CHOICE < 1 || CHOICE > ${#CANDS[@]} )); then
  echo "Opción inválida." >&2
  exit 2
fi
TARGET="${CANDS[$((CHOICE-1))]}"
case "$TARGET" in
  module:*) exec python3 -m "${TARGET#module:}" "$@" ;;
  *.py)     exec python3 "$TARGET" "$@" ;;
  *.sh)     exec bash "$TARGET" "$@" ;;
  *)        echo "Tipo no soportado: $TARGET" >&2; exit 3 ;;
esac
