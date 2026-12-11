@echo off
title Vivoki by IWIL Ignite - Platform Launcher
color 0B
cd /d "%~dp0"

echo ========================================================
echo   Vivoki by IWIL Ignite - AI Skill Intelligence Platform
echo ========================================================
echo.

if not exist "node_modules" (
  echo [1/3] Installing platform dependencies...
  call npm install
  if errorlevel 1 (
    echo ERROR: npm install failed. Please ensure Node.js is installed.
    pause
    exit /b 1
  )
) else (
  echo [1/3] Dependencies verified.
)

echo [2/3] Launching Vivoki locally & across network (--host)...
echo       Local URL:   http://localhost:5173
echo       Tip: Run "start.bat --global" to also open a public tunnel URL.
echo.

start "" "http://localhost:5173"

if /I "%~1"=="--global" (
  echo [3/3] Starting dev server + global tunnel...
  start "Vivoki Dev Server" cmd /k "npm run dev -- --host --port 5173"
  timeout /t 3 /nobreak >nul
  npx --yes localtunnel --port 5173
) else (
  echo [3/3] Starting Vite server (Press Ctrl+C to stop)...
  call npm run dev -- --host --port 5173
)
