@echo off
REM FINIT - Quick Start Script for Windows

echo.
echo 🎨 FINIT - Professional 3D Design Studio
echo =========================================
echo.

REM Check if node_modules exists
if not exist "node_modules" (
    echo 📦 Installing dependencies...
    call npm install
    echo ✅ Dependencies installed
    echo.
)

echo 🚀 Starting development server...
echo.
echo The application will be available at:
echo   👉 http://localhost:5173/
echo.
echo Press Ctrl+C to stop the server
echo.

call npm run dev
pause
