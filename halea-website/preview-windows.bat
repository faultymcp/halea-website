@echo off
rem Double-click to preview the Halea site with fonts and animations working.
cd /d "%~dp0"
where python >nul 2>nul && (set PY=python) || (set PY=py)
start "" /b cmd /c "timeout /t 2 >nul & start http://localhost:8000"
echo Halea preview running at http://localhost:8000  (close this window to stop)
%PY% -m http.server 8000
