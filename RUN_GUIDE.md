# KarmaHealth - Run Guide (Windows + XAMPP)

Follow these steps to run the massive KarmaHealth ecosystem on your machine.

## 0. 🚨 XAMPP Fix (If MySQL is crashing)

If MySQL in XAMPP keeps stopping with "Error 176" or similar:
1.  Go to the `karmahealth` folder.
2.  Right-click `fix_xampp.bat` and select **Run as Administrator**.
3.  Restart MySQL in XAMPP.

## 1. Database Setup (XAMPP)

1.  Open **XAMPP Control Panel**.
2.  Start **Apache** and **MySQL**.
3.  Open browser: `http://localhost/phpmyadmin`.
4.  Click **SQL** tab.
5.  Copy/Paste content from `karma_health_backend/setup.sql`:
    ```sql
    CREATE DATABASE IF NOT EXISTS karma_health_db;
    CREATE USER IF NOT EXISTS 'karma_admin'@'localhost' IDENTIFIED BY 'Karma@5570';
    GRANT ALL PRIVILEGES ON karma_health_db.* TO 'karma_admin'@'localhost';
    FLUSH PRIVILEGES;
    ```
6.  Click **Go**.

## 2. Backend Setup (Django)

1.  Open Terminal (PowerShell):
    ```powershell
    cd karmahealth/karma_health_backend
    ```
2.  Install dependencies:
    ```powershell
    pip install -r requirements.txt
    ```
3.  Run Migrations:
    ```powershell
    python manage.py makemigrations
    python manage.py migrate
    ```
4.  Create Super Admin:
    ```powershell
    python manage.py createsuperuser
    ```
5.  Start Server:
    ```powershell
    python manage.py runserver
    ```

## 3. Web Dashboard Setup (Next.js)

1.  New Terminal:
    ```powershell
    cd karmahealth/karma_health_admin
    ```
2.  Install & Start:
    ```powershell
    npm install
    npm run dev
    ```
    - Check: `http://localhost:3000`

## 4. Mobile App Setup (Flutter)

1.  New Terminal:
    ```powershell
    cd karmahealth/karma_health_app
    ```
2.  Run:
    ```powershell
    flutter pub get
    flutter run
    ```
