@echo off
echo Generating self-signed SSL certificates for development...

:: Create ssl directory if it doesn't exist
if not exist "ssl" mkdir ssl

:: Check if OpenSSL is available
where openssl >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: OpenSSL is not installed or not in PATH.
    echo.
    echo Please install OpenSSL or use the following Node.js alternative:
    echo npm install -g mkcert
    echo mkcert -install
    echo mkcert localhost 127.0.0.1
    echo.
    echo Or download OpenSSL from: https://slproweb.com/products/Win32OpenSSL.html
    pause
    exit /b 1
)

:: Generate private key
echo Generating private key...
openssl genrsa -out ssl/key.pem 2048

:: Generate certificate
echo Generating certificate...
openssl req -new -x509 -key ssl/key.pem -out ssl/cert.pem -days 365 -subj "/C=US/ST=Dev/L=Dev/O=Dev/OU=Dev/CN=localhost"

echo.
echo SSL certificates generated successfully!
echo key.pem and cert.pem are now in the ssl/ directory
echo.
echo To use HTTPS, restart the server after running this script.
echo.
echo Note: Browsers will show security warnings for self-signed certificates.
echo You can safely ignore these warnings in development.
echo.
pause
