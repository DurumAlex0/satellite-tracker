# Satellite Tracker

Satellite Tracker is a web application that shows the current position of the
International Space Station (ISS). It is my final project (TFC) for the Desarrollo de
Aplicaciones Multiplataforma course, and this repository contains its first working version.

Live site: https://satellite-tracker-alex.netlify.app

The website is online, but the server currently runs locally with Docker, so the
coordinates only appear on a computer where the server is running.

## Description

Thousands of satellites orbit the Earth, but most of the tools that track them use flat
maps or interfaces that are hard to understand for people without technical knowledge.
The goal of this project is to build a simple and visual application where anyone can
see where a satellite is at any moment.

In this first version the application tracks the ISS. A server calculates its latitude,
longitude and altitude from real orbital data, and the website asks the server for the
position every 5 seconds and updates it on screen.

The website has two pages:

- `index.html`: shows the ISS coordinates.
- `globe.html`: shows the ISS moving on an interactive 3D globe.

## How it works

The project is split into two parts: a backend and a frontend.

The backend is a server written in Python with FastAPI. To know where a satellite is,
the server needs its orbital data, a short set of numbers called a TLE that describes
its orbit. The server downloads the ISS's TLE from CelesTrak and saves it for two hours,
because the orbit barely changes in that time and CelesTrak limits how often you can
download it. If CelesTrak is not available, the server gets the same data from the N2YO
API instead. With the TLE, the Skyfield library calculates the satellite's exact position
at the current moment using the SGP4 model, the standard method used to predict satellite
positions. The server returns the result at the `/iss` address in JSON format.

The backend runs inside a Docker container, so it works the same way on any computer
without having to install Python or its libraries by hand.

The frontend is made with HTML, CSS and JavaScript and is hosted on Netlify. Every 5
seconds, JavaScript sends a request to the server and shows the latitude, longitude and
altitude it receives. The 3D globe is drawn with the CesiumJS library.

## Technologies

- **Python:** main language of the backend, chosen for its scientific libraries.
- **FastAPI:** framework used to create the server and its API.
- **Skyfield:** library that calculates satellite positions from orbital data.
- **Docker:** runs the backend in a container.
- **HTML, CSS and JavaScript:** structure, design and behaviour of the website.
- **CesiumJS:** library that draws the 3D globe.
- **Netlify:** hosts the website and updates it automatically from GitHub.
- **CelesTrak and N2YO:** sources of the orbital data.
- **Git and GitHub:** version control.

## Security

The N2YO API key is kept in a `.env` file that is not uploaded to GitHub. Docker passes
it to the server when the container starts, so it is never copied into the code or into
the container image. The Cesium token is used by the browser to load the globe, so it is visible in
`frontend/config.js`. Cesium tokens are designed to be used in public web pages.

## Running the project

1. Install Docker Desktop.
2. Create a `.env` file from `.env.example` and add the N2YO API key.
3. Start the server with `docker compose up --build`.
4. Open the website. The server can also be checked at http://127.0.0.1:8000/iss

## Project structure

```
backend/             Python server
frontend/            Website (coordinates page and 3D globe)
Dockerfile           Instructions to build the server's container
docker-compose.yml   Starts the server with one command
netlify.toml         Netlify configuration
.env.example         List of the keys the project needs
```
