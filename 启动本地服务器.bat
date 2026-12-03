@echo off
chcp 65001 >nul
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo.
  echo  [!] 没有找到 Node.js。
  echo      可以改用: python -m http.server 8080
  echo      或直接双击 index.html（3D文字页会缺字体/材质）
  echo.
  pause
  exit /b 1
)
node server.js %1
pause