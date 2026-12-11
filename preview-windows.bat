@echo off
rem Double-click to preview the Halea site.
cd /d "%~dp0"
where python >nul 2>nul && (python preview.py) || (py preview.py)
pause
