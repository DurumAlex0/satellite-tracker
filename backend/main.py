# Satellite Tracker - backend
# Finds out where the ISS (International Space Station) is right now.
# FastAPI to create the server
# CelesTrack to recive the orbit, the server tracks the ISS position. N2YO if it fails.
# CesiumJS to draw earth via CesiumION
# Docker container for other users
# In future use Render to publish Docker server for other computers to use.

import os

import requests
from dotenv import load_dotenv
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from skyfield.api import EarthSatellite, load, wgs84

# Read the API key from the .env file
load_dotenv()
N2YO_API_KEY = os.getenv("N2YO_API_KEY")

ISS_ID = 25544
SAVED_FILE = "iss.tle"

ts = load.timescale()


#Three ways to get the ISS's orbit data

def get_from_saved_file():
    satellites = load.tle_file(SAVED_FILE)
    return satellites[0]


def get_from_celestrak():
    url = "https://celestrak.org/NORAD/elements/gp.php?CATNR=25544&FORMAT=tle"
    satellites = load.tle_file(url, filename=SAVED_FILE, reload=True)
    return satellites[0]


def get_from_n2yo():
    url = f"https://api.n2yo.com/rest/v1/satellite/tle/{ISS_ID}"
    answer = requests.get(url, params={"apiKey": N2YO_API_KEY})
    data = answer.json()
    line1, line2 = data["tle"].splitlines()
    return EarthSatellite(line1, line2, "ISS", ts)


#Decide which way to use

def saved_file_is_recent():
    # Is there a saved file, and is it less than 2 hours old?
    if not os.path.exists(SAVED_FILE):
        return False
    hours_old = load.days_old(SAVED_FILE) * 24
    return hours_old < 2


def get_iss():
    if saved_file_is_recent():
        print("Using the saved file")
        return get_from_saved_file()

    try:
        print("Downloading from CelesTrak")
        return get_from_celestrak()
    except Exception:
        print("CelesTrak failed, asking N2YO instead")
        return get_from_n2yo()


# ---------- The server ----------

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["GET"],
)


# Lets a website on the internet talk to this server on your own computer
@app.middleware("http")
async def allow_private_network(request, call_next):
    response = await call_next(request)
    response.headers["Access-Control-Allow-Private-Network"] = "true"
    return response


@app.get("/")
def home():
    return {"message": "Satellite Tracker server is running"}


@app.get("/iss")
def iss_position():
    iss = get_iss()

    now = ts.now()
    position = iss.at(now)


    lat, lon = wgs84.latlon_of(position)
    height = wgs84.height_of(position)

    return {
        "name": "ISS",
        "latitude": round(float(lat.degrees), 2),
        "longitude": round(float(lon.degrees), 2),
        "altitude_km": round(float(height.km)),
    }
