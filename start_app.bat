@echo off
chcp 65001 >nul
setlocal
title منصة دكتور مصطفى للبحث العلمي - Dr. Mustafa Research Hub

cd /d "%~dp0"
set "PORT=8765"
set "URL=http://localhost:%PORT%/index.html"

echo.
echo ====================================================================
echo   منصة دكتور مصطفى للبحث العلمي - Dr. Mustafa Research Hub
echo ====================================================================
echo.

where python >nul 2>nul
if %ERRORLEVEL% EQU 0 (
  echo [OK] Starting local server with Python on %URL%
  echo      يمكنك تثبيت المنصة كتطبيق مستقل (PWA) من شريط العنوان في Chrome أو Edge.
  echo      أغلق هذه النافذة أو اضغط Ctrl+C لإيقاف الخادم المحلي.
  echo.
  start "" "%URL%"
  python -m http.server %PORT% --bind 127.0.0.1
  goto :end
)

where py >nul 2>nul
if %ERRORLEVEL% EQU 0 (
  echo [OK] Starting local server with Python Launcher on %URL%
  echo      يمكنك تثبيت المنصة كتطبيق مستقل (PWA) من شريط العنوان في Chrome أو Edge.
  echo      أغلق هذه النافذة أو اضغط Ctrl+C لإيقاف الخادم المحلي.
  echo.
  start "" "%URL%"
  py -m http.server %PORT% --bind 127.0.0.1
  goto :end
)

where npx >nul 2>nul
if %ERRORLEVEL% EQU 0 (
  echo [OK] Starting local server with Node.js (npx serve) on %URL%
  echo      يمكنك تثبيت المنصة كتطبيق مستقل (PWA) من شريط العنوان في Chrome أو Edge.
  echo      أغلق هذه النافذة أو اضغط Ctrl+C لإيقاف الخادم المحلي.
  echo.
  start "" "%URL%"
  npx --yes http-server -a 127.0.0.1 -p %PORT% -c-1
  goto :end
)

echo [INFO] Python / Node.js غير مثبتين على جهازك.
echo        سيتم فتح ملف index.html مباشرة في المتصفح (تعمل كل الميزات محليًا بالكامل).
echo.
start "" "%~dp0index.html"

:end
endlocal
