#!/usr/bin/env bash
# Renders the CV HTML sources in this folder to PDFs in public/cv/ using headless Chrome.
# Usage: npm run cv   (or: bash cv/build.sh)
set -euo pipefail

here="$(cd "$(dirname "$0")" && pwd)"
out="$here/../public/cv"
mkdir -p "$out"

chrome="${CHROME:-$(command -v google-chrome || command -v google-chrome-stable || command -v chromium || command -v chromium-browser)}"

render() {
  "$chrome" --headless=new --disable-gpu --no-pdf-header-footer \
    --print-to-pdf="$out/$2" "file://$here/$1" 2>/dev/null
  echo "built public/cv/$2"
}

render backend-network-systems.html Nicanor_Nicolas_CV_Backend_Network_Systems.pdf
render ml-ai-evaluation.html        Nicanor_Nicolas_CV_ML_AI_Evaluation.pdf
render it-change-release.html       Nicanor_Nicolas_CV_IT_Change_Release.pdf
