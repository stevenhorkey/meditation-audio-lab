# Meditation Audio Lab

A deliberately minimal, separate iPhone PWA for testing Spotify mixing with pre-rendered spoken meditation prompts.

## Run locally
Install Node 22, ImageMagick and FFmpeg with libflite support, then run:
```sh
sh generate-audio.sh
sh generate-icons.sh
node server.mjs
```
Visit http://localhost:8080. Alternatively build and run the Dockerfile. Railway automatically builds the Dockerfile and uses the supplied PORT.

## Test
Start Spotify and return to the app. Select ambient, transient, transient-solo, playback or auto, and a 90-second track or brief standalone cue. For lock and app-switch tests, use the long track with prompts at 0, 15, 35, 55 and 75 seconds. Record whether you actually heard each source. Repeat on Safari and after adding the app to the Home Screen. Copy a report for analysis. The Audio Session API is experimental, and a reported session type is not proof of audible mixing. No Spotify integration, credentials, or personal information is collected by the server. Results remain in device-local storage. Browser and standalone storage may be separate.

The voice is an offline Flite test voice, not a production AI narration service. The continuous track encodes silence so JS background timers are not necessary. HTTP range requests and service worker caching support media playback and offline use.
