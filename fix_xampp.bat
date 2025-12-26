@echo off
echo ==========================================
echo      KarmaHealth XAMPP Repair Tool
echo ==========================================
echo.
echo This script will verify if XAMPP is installed in the default location
echo and attempt to fix the 'Error 176 Aria Engine' crash.
echo.

if exist "C:\xampp\mysql\data\aria_log_control" (
    echo [INFO] Found corrupted file at C:\xampp\mysql\data\aria_log_control
    echo [ACTION] Stopping any running MySQL processes...
    taskkill /F /IM mysqld.exe >nul 2>&1
    
    echo [ACTION] Deleting corrupted log file...
    del "C:\xampp\mysql\data\aria_log_control"
    
    if exist "C:\xampp\mysql\data\aria_log_control" (
        echo [ERROR] Failed to delete file. Please run this script as Administrator.
    ) else (
        echo [SUCCESS] Corrupted file deleted.
    )
) else (
    echo [INFO] File 'aria_log_control' not found in default location.
    echo If your XAMPP is in a different folder, please delete 'mysql\data\aria_log_control' manually.
)

echo.
echo ==========================================
echo Repair Complete.
echo 1. Open XAMPP Control Panel.
echo 2. Click START on MySQL.
echo 3. It should now run green.
echo ==========================================
pause
