@echo off
echo Initializing Git Repository...
git init

echo Adding files...
git add .

echo Committing files...
git commit -m "Initial commit of KarmaHealth Ecosystem"

echo.
echo ========================================================
echo Git Repository Initialized!
echo.
echo NEXT STEPS:
echo 1. Go to https://github.com/new
echo 2. Create a repository named 'KarmaHealthEcosystem'
echo 3. Run the following commands manually:
echo.
echo    git branch -M main
echo    git remote add origin https://github.com/choprakapil/KarmaHealthEcosystem.git
echo    git push -u origin main
echo ========================================================
pause
