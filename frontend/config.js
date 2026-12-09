// Settings for the globe page.

// 1. Your Cesium ion access token (from ion.cesium.com -> Access Tokens -> Default).
//    Cesium tokens are made to be used in web pages, so this file can go on GitHub.
//    Protect it by restricting the token to your Netlify address in your Cesium account.
const CESIUM_TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJub25jZSI6IkUtcG51R01nNl9IRTNRRU0iLCJqdGkiOiJiYjQwZTJhNC02YzBmLTQ4NjgtODUxMi1mMGRjYWNkOWI3ZjMiLCJpZCI6NTU2ODA3LCJpc3MiOiJodHRwczovL2FwaS5jZXNpdW0uY29tIiwiYXVkIjoidW5kZWZpbmVkX2RlZmF1bHQiLCJpYXQiOjE3OTU2MjAyNjN9.f3Kdim981rxIULYJoGBL5jmFDaAgrPg8LyX7sdPNcFo";

// 2. Where the Python server is.
//    On your Mac it's your own computer; online it's the Render address.
const ONLINE_SERVER = "PASTE_YOUR_RENDER_ADDRESS_HERE";

const runningOnMyMac = location.hostname === "localhost" || location.hostname === "127.0.0.1" || location.protocol === "file:";
const SERVER_URL = runningOnMyMac ? "http://127.0.0.1:8000" : ONLINE_SERVER;
