@echo off
cd /d "%~dp0"
echo ======================================
echo           SQOT FUTURE ENGINE 2.0
echo ======================================
echo.
python -m pip install -r requirements.txt
if errorlevel 1 (
  echo.
  echo Could not install the required package. Check that Python is installed.
  pause
  exit /b 1
)
echo.
echo Starting SQOT. Keep this window open while using the website.
echo Open http://127.0.0.1:5000 in your browser.
echo.
python app.py
pause
