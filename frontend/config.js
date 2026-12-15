// Settings for the globe page.

// 1. Your Cesium ion access token (from ion.cesium.com -> Access Tokens -> Default).
//    Cesium tokens are made to be used in web pages, so this file can go on GitHub.
//    Protect it by restricting the token to your Netlify address in your Cesium account.
const CESIUM_TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJub25jZSI6IkUtcG51R01nNl9IRTNRRU0iLCJqdGkiOiJiYjQwZTJhNC02YzBmLTQ4NjgtODUxMi1mMGRjYWNkOWI3ZjMiLCJpZCI6NTU2ODA3LCJpc3MiOiJodHRwczovL2FwaS5jZXNpdW0uY29tIiwiYXVkIjoidW5kZWZpbmVkX2RlZmF1bHQiLCJpYXQiOjE3OTU2MjAyNjN9.f3Kdim981rxIULYJoGBL5jmFDaAgrPg8LyX7sdPNcFo";

// 2. Where the Python server is.
//    While it's empty, the page uses the server running in Docker on this same computer.
//    Later, put the online (Render) address here, e.g. "https://satellite-tracker.onrender.com".
const ONLINE_SERVER = "";

const SERVER_URL = ONLINE_SERVER !== "" ? ONLINE_SERVER : "http://127.0.0.1:8000";
