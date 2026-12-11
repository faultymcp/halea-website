#!/bin/bash
# Double-click to preview the Halea site with fonts and animations working.
cd "$(dirname "$0")"
(sleep 1 && open http://localhost:8000) &
echo "Halea preview running at http://localhost:8000 (close this window to stop)"
python3 -m http.server 8000
