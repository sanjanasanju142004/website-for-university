@echo off
echo ===========================================
echo Nexus University App - Build ^& Preview Menu
echo ===========================================
echo.
echo Installing and verifying all required dependencies...
call npm install
if %errorlevel% neq 0 (
    echo [ERROR] Failed to install dependencies! Please check your Node.js or npm version.
    pause
    exit /b %errorlevel%
)

echo.
echo Building the production-ready React application...
call npm run build
if %errorlevel% neq 0 (
    echo [ERROR] The build failed! Please check the terminal output for syntax issues.
    pause
    exit /b %errorlevel%
)

echo.
echo Build successful! Launching the high-speed preview server...
echo.
call npm run preview
pause
