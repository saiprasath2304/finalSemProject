# IoT GPS Tracker Backend (Django)

## Overview

This is the **backend for the IoT GPS Tracker project**.  

It allows devices (ESP32, mock scripts, or other IoT devices) to send GPS coordinates, stores them in a database, and exposes APIs for fetching and managing location data.

- **Technology:** Python 3, Django 4.x, Django REST Framework  
- **Database:** SQLite (default; can be changed to PostgreSQL/MySQL)  
- **Features:**  
  - Receive GPS data via POST requests  
  - Retrieve all location data via GET requests  
  - Admin interface to view stored locations  

---

## Requirements

- Python 3.10+  
- Django 4.x  
- Django REST Framework  
- django-cors-headers (for React frontend)  

---

## Setup Instructions

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd tracker_backend
````

### 2. Create and activate virtual environment

```bash
python -m venv .venv
```

* **Windows**:

```bash
.venv\Scripts\activate
```

* **Mac/Linux**:

```bash
source .venv/bin/activate
```

### 3. Install dependencies

```bash
pip install -r requirements.txt
```

**Example `requirements.txt`:**

```
Django==4.3.1
djangorestframework==3.20.0
django-cors-headers==4.0.0
```

---

### 4. Apply database migrations

```bash
python manage.py makemigrations
python manage.py migrate
```

---

### 5. Create a superuser (for admin panel)

```bash
python manage.py createsuperuser
```

Follow the prompts to set username, email, and password.
Access the admin panel at: `http://127.0.0.1:8000/admin/`

---

### 6. Run the development server

```bash
python manage.py runserver
```

Server will run at:

```
http://127.0.0.1:8000/
```

---

## API Endpoints

### Location API

* **URL:** `/api/location/`
* **Methods:** `GET`, `POST`

#### POST Request Example:

```json
{
  "device_id": "MOCK123",
  "latitude": 13.0842,
  "longitude": 80.2712
}
```

* **Returns:** `201 Created` on success

#### GET Request Example:

```
GET http://127.0.0.1:8000/api/location/
```

* **Returns:** JSON list of all stored locations

---

## Admin Panel

* Access: `http://127.0.0.1:8000/admin/`
* Login with superuser credentials
* You can view, edit, and delete stored locations

---

## CORS (for React/Flutter frontend)

If your frontend runs on a different port (e.g., `localhost:3000`):

1. Install:

```bash
pip install django-cors-headers
```

2. In `settings.py`:

```python
INSTALLED_APPS = [
    ...,
    "corsheaders",
]

MIDDLEWARE = [
    "corsheaders.middleware.CorsMiddleware",
    ...,
]

CORS_ALLOW_ALL_ORIGINS = True  # For development only
```

---

## Models

### Location

| Field      | Type     | Description              |
| ---------- | -------- | ------------------------ |
| device_id  | Char     | Unique ID of the tracker |
| latitude   | Float    | GPS latitude             |
| longitude  | Float    | GPS longitude            |
| created_at | DateTime | Timestamp of the record  |

---

## Notes

* **Trailing slash is important:** `/api/location/`
* Use **mock scripts** to simulate GPS data before connecting real IoT devices
* For production: use **PostgreSQL** and secure CORS settings

This is a full standalone backend README in markdown format. You can save it as `README.md` in your `tracker_backend` folder.


FOR TESTING
for now run only these two commands - python mock_tracker.py and python manage.py runserver before this activate venv, and for frontend - do npm start enough
