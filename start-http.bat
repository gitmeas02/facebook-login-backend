@echo off
echo Starting Facebook Login Backend in HTTP mode...
echo.

REM Temporarily rename SSL certificates to force HTTP mode
if exist "ssl\cert.pem" (
    ren "ssl\cert.pem" "cert.pem.temp"
    echo SSL certificate temporarily disabled
)
if exist "ssl\key.pem" (
    ren "ssl\key.pem" "key.pem.temp"
    echo SSL key temporarily disabled
)

echo Starting server in HTTP mode...
npm run start:hotreload

REM Restore SSL certificates when done
if exist "ssl\cert.pem.temp" (
    ren "ssl\cert.pem.temp" "cert.pem"
    echo SSL certificate restored
)
if exist "ssl\key.pem.temp" (
    ren "ssl\key.pem.temp" "key.pem"
    echo SSL key restored
)

echo Backend stopped
pause
// --- Find ---
// d:\FacebookLogin\facebook_backend\ssl>cd d:\FacebookLogin\facebook_backend && tasklist | findstr node
// d:\FacebookLogin\facebook_backend\ssl>taskkill /f /im node.exe                                                 
// d:\FacebookLogin\facebook_backend\ssl>cd d:\FacebookLogin\facebook_backend\ssl && move cert.pem cert.pem.backup && move key.pem key.pem.backup