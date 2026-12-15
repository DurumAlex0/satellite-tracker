// Simple page: asks the server where the ISS is every 5 seconds and shows the numbers.

async function updateCoordinates() {
  try {
    const answer = await fetch(SERVER_URL + "/iss");
    const data = await answer.json();

    document.getElementById("lat").textContent = data.latitude + "°";
    document.getElementById("lon").textContent = data.longitude + "°";
    document.getElementById("alt").textContent = data.altitude_km + " km";

    const time = new Date().toLocaleTimeString();
    document.getElementById("status").textContent = "Last updated: " + time;
  } catch (error) {
    document.getElementById("status").textContent =
      "Can't reach the server at " + SERVER_URL + ". Is Docker running?";
  }
}

updateCoordinates();
setInterval(updateCoordinates, 5000);
