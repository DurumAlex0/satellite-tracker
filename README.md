# Satellite Tracker

A web application that shows thousands of real satellites moving live on a 3D globe.
Users can click any satellite to see its details and orbit, filter by type
(space stations, Starlink, GPS, weather, debris), and get predictions of when
satellites like the ISS will be visible from their location.

## How it works

- **Backend (Python + FastAPI):** downloads orbital data, calculates satellite
  positions with the SGP4 algorithm (Skyfield), predicts passes and serves the
  data to the frontend.
- **Frontend (JavaScript):** draws the 3D globe in the browser and shows the
  satellites moving on it.

## Data sources

- [CelesTrak](https://celestrak.org/): orbital data (TLEs) for tracked satellites
- [N2YO](https://www.n2yo.com/api/): satellite positions and visible passes (API key)
- [Cesium ion](https://cesium.com/ion/): 3D globe imagery (access token)

## Setup

1. Install the dependencies: `pip install -r requirements.txt`
2. Copy `.env.example` to `.env` and add your API keys.

## Project structure

```
backend/    Python server: orbital calculations and API
frontend/   Web page with the 3D globe
```
