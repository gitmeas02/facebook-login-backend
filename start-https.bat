@echo off
echo Starting Facebook Login Backend with HTTPS support...
echo.

:: Generate SSL certificates and start the server
echo Starting NestJS server with HTTPS...
npm run start:https
