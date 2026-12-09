// The globe page: shows the ISS on a 3D Earth and moves it every 5 seconds.

// 1. Create the globe
Cesium.Ion.defaultAccessToken = CESIUM_TOKEN;

const viewer = new Cesium.Viewer("globe", {
  animation: false,
  timeline: false,
  baseLayerPicker: false,
  geocoder: false,
  sceneModePicker: false,
  navigationHelpButton: false,
  fullscreenButton: false,
});

// 2. Put a yellow dot with a label for the ISS (it starts at 0, 0 until we get data)
const iss = viewer.entities.add({
  name: "ISS",
  position: Cesium.Cartesian3.fromDegrees(0, 0, 0),
  point: { pixelSize: 12, color: Cesium.Color.YELLOW, outlineColor: Cesium.Color.WHITE, outlineWidth: 2 },
  label: { text: "ISS", font: "14px sans-serif", pixelOffset: new Cesium.Cartesian2(0, -22) },
});

const statusText = document.getElementById("status");
const detailsText = document.getElementById("details");

// 3. Ask our Python server where the ISS is, and move the dot there
async function updateIss() {
  try {
    const answer = await fetch(SERVER_URL + "/iss");
    const data = await answer.json();

    iss.position = Cesium.Cartesian3.fromDegrees(data.longitude, data.latitude, data.altitude_km * 1000);

    statusText.textContent = "International Space Station (live)";
    detailsText.innerHTML =
      "Latitude: " + data.latitude + "°<br>" +
      "Longitude: " + data.longitude + "°<br>" +
      "Altitude: " + data.altitude_km + " km";
  } catch (error) {
    statusText.textContent = "Can't reach the server. It may be starting up, so try again in a minute.";
  }
}

// 4. Do it now, and then every 5 seconds
updateIss();
setInterval(updateIss, 5000);
