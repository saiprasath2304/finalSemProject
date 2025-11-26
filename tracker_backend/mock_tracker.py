import requests
import random
import time

API_URL = "http://127.0.0.1:8000/api/location/"  # Django endpoint
DEVICE_ID = "MOCK123"

def generate_random_location():
    # Randomly move around near Chennai, for example
    base_lat, base_lon = 13.0827, 80.2707
    return (
        base_lat + random.uniform(-0.01, 0.01),
        base_lon + random.uniform(-0.01, 0.01)
    )

while True:
    lat, lon = generate_random_location()
    data = {
        "device_id": DEVICE_ID,
        "latitude": lat,
        "longitude": lon
    }
    try:
        res = requests.post(API_URL, json=data)
        print(f"Sent: {data}, Response: {res.status_code}")
    except Exception as e:
        print("Error:", e)

    time.sleep(5)  # send every 5 seconds
