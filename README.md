# FRAME

## Host free on GitHub Pages
1. Create a public repository and upload every file in this folder to its root.
2. Settings > Pages > Deploy from a branch > main, / (root).
3. Open the https address it gives you in Chrome on your phone.

## Install on a Pixel
Open the address in Chrome, then menu (three dots) > Add to Home screen > Install. Allow the camera, then tap "AI model" once while online.

## Updating
After changing files, raise `frame-app-v1` in sw.js, or the old cached copy keeps loading.

## Limits
- "Save photo" downloads a JPEG to Downloads; it should show in Google Photos under the device folders.
- Torch and zoom appear only if Chrome reports support.
- Rear captures use Chrome's photo capture where available, without the Pixel camera app's HDR+ or Night Sight. Its crop may differ slightly from the preview.
- Clearing Chrome's site data deletes the library. Save photos you care about.
- The model knows about 80 everyday object types (people, pets, food, cups and so on). Guidance is rule-based on its boxes and on brightness.

## Not built yet
Whites, blacks, vibrance, HSL, grading, curves, halation, glow, light leaks, dust, scratches, motion effects,
paper/negative/camera-spec frames, tap to focus, exposure control, a full model manager screen,
distraction and angle analysis, splash screens. Plain JavaScript, not TypeScript/Vite, so there is no build step.

## Licences
MediaPipe Tasks Vision and EfficientDet-Lite0: Apache 2.0. Presets are original.

## Test on your phone
Not yet tested on a device: camera, flip, capture, sliders, presets, export, library, model download, offline launch.

