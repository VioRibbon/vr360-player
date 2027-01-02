# VR360 Player

**English** | [简体中文](README.zh-CN.md)

Watch a local 360° video or explore a 3D scene in your browser. Your files and camera frames stay on your device.

[Open the 360° player](https://vioribbon.github.io/vr360-player/) · [Open the spatial viewer](https://vioribbon.github.io/vr360-player/spatial/)

![Desktop panorama with a sunset harbor, file picker and viewing controls](docs/assets/panorama.jpg)

## Try it without a file

Drag the harbor panorama to look around. Then open the spatial viewer and tap **试播港口示例** (preview the harbor) to see a 3D scene. Both examples are drawn in the browser. The controls are in Simplified Chinese.

| What you have | Where to open it | What you can do |
| --- | --- | --- |
| Monoscopic 2:1 equirectangular video, such as an MP4 | **选择视频** in the player or **选全景视频** in the spatial viewer | Drag or turn to look around from the camera's original viewpoint. Tap the picture to reveal playback controls. |
| A self-contained GLB or a ZIP containing one GLB | **选三维场景** in the spatial viewer | Look around and, on a supported phone, move the viewpoint using the rear camera. |

Keep textures and other resources inside the GLB. The viewer limits both the selected 3D file and the unpacked GLB to 100 MiB each. This limit does not apply to the video picker.

![Spatial viewer in a landscape mobile viewport with the 3D crane demo and file controls](docs/assets/spatial.jpg)

## On a phone

1. On iPhone, open the HTTPS links above in Safari. In the player, tap **开启陀螺仪** (enable motion) and allow motion and orientation access when prompted. Hold the phone upright, face forward and tap **回正** (recenter). In a 3D scene, use **360° 环视** for the same motion control.
2. For a phone headset, turn off portrait lock, rotate to landscape and tap **眼镜模式** (split screen). If the two views do not line up, use **重影校准** in the video player, then tap **完成** to save the spacing on this device.
3. To move inside a 3D scene, tap **环境定位** and allow motion and camera access. Aim the rear camera at a well-lit, textured surface. Keep still until **进入场景** (enter scene) is available. Try small movements while holding the phone. Stay in place when wearing a headset.
4. If the room lacks visible detail, open the [backup marker](https://vioribbon.github.io/vr360-player/spatial/target.html) on a computer. Tap **改用定位图** on the phone and keep the square and its white border in view.

The camera is only used for spatial tracking. You can drag to look around without granting camera or motion access. To launch either viewer from the iPhone Home Screen, open that viewer in Safari and choose **Share → Add to Home Screen**.

## On a computer

Use a current WebGL-capable browser with hardware acceleration enabled. Choose a file from disk, drag to change direction and click **回正** to reset the view. Video decoding depends on the browser and operating system. If playback fails, try an H.264 MP4 that plays in the same browser.

## Run locally

From the repository root, run the following with Python 3. No build step is required.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Open [the player](http://localhost:8000/) or [the spatial viewer](http://localhost:8000/spatial/) on that computer. Use HTTPS when testing on a phone. A plain HTTP address on your local network can block camera and motion access. Sensor availability varies by device and browser.

## Files

- `index.html`, `player.js`, `harbor.js` — panorama controls, WebGL playback and the built-in illustration.
- `spatial/` — 3D viewer, camera tracking workers and backup marker.
- `app.webmanifest`, `spatial/app.webmanifest`, `*.png` — Home Screen launch settings and icons.
- `docs/assets/` — browser screenshots.

## License

Original project code is available under the [MIT License](LICENSE). Bundled third-party components retain their own licenses. See [third-party notices](spatial/licenses.txt), including the LGPL notice for AForge.NET.
