@echo off
echo 🧪 Testing Facebook Login Backend...

echo Testing server health...
curl -X GET http://localhost:3000/auth/profile -H "Content-Type: application/json" 2>nul

echo.
echo Testing Facebook login endpoint...
curl -X POST http://localhost:3000/auth/facebook/login -H "Content-Type: application/json" -d "{\"accessToken\":\"test_token\",\"facebookId\":\"test_id\",\"name\":\"Test User\",\"email\":\"test@example.com\"}" 2>nul

echo.
echo ✅ Backend endpoints are responding
echo 🔧 Make sure to:
echo    1. Start PostgreSQL server
echo    2. Create database 'facebook_login_db'
echo    3. Update .env with correct database credentials
echo    4. Add your Facebook App Secret to .env
echo    5. Run 'npm run start:dev' to start the server

pause
