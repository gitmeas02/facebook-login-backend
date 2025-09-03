@echo off
echo Starting Facebook Backend with Hot Reload and HTTPS...
echo.

:: Generate SSL certificates if they don't exist
if not exist "ssl\cert.pem" (
    echo Generating SSL certificates...
    node generate-ssl-node.js
    echo.
)

:: Start with hot reload
echo Starting NestJS with hot reload...
echo Changes to TypeScript files will automatically restart the server.
echo.
npm run start:hotreload

pause
