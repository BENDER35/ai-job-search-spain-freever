#!/data/data/com.termux/files/usr/bin/bash
# Versión Termux de ai-job-search-spain-freever. No requiere root.
set -euo pipefail
echo "ai-job-search-spain-freever — versión Termux"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
if [ -f "$ROOT/README.md" ]; then head -20 "$ROOT/README.md"; fi
if [ $# -gt 0 ]; then
  echo "Ejecutando: $*"
  "$@"
else
  echo "Uso: ./ai-job-search-spain-freever.sh <comando> [args...]"
  echo "Ejemplo: ./ai-job-search-spain-freever.sh bash $ROOT/scripts/build.sh"
fi
