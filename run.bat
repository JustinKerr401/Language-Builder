@echo off

echo Starting React frontend...
start "React Frontend" cmd /k "cd /d %~dp0client && npm run dev"

echo Starting Express backend...
start "Express Backend" cmd /k "cd /d %~dp0server && npm run startDev"

echo Both applications launched!
