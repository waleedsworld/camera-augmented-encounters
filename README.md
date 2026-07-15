<div align="center">

# AR Encounters 📸✨

### Point your camera at the world, drop a 3D model into it, and walk around your creation — all from a browser tab.

*No app store. No headset. No fuss.*

<br />

[![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![three.js](https://img.shields.io/badge/three.js-r150-000000?logo=three.js&logoColor=white)](https://threejs.org/)
[![react-three-fiber](https://img.shields.io/badge/react--three--fiber-8-black?logo=react&logoColor=61DAFB)](https://docs.pmnd.rs/react-three-fiber)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-38BDF8?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![WebXR](https://img.shields.io/badge/WebXR-ready-FF3E00?logo=webgl&logoColor=white)](https://immersiveweb.dev/)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](#-contributing)

<br />

![AR Encounters demo — placing a 3D model into a live camera feed](assets/demo.gif)

<sub><i>▲ Drop <code>assets/demo.gif</code> here — a short screen capture of the place-a-model flow. The still frames below work today.</i></sub>

</div>

---

**AR Encounters** is a lightweight, browser-based augmented-reality playground. It grabs your device camera, overlays a live WebGL scene on top of the feed, and lets you place bundled 3D models into the room. Tilt your phone to aim, tap **Place here**, and the model lands in your scene with a little floating-and-spinning flourish. It is built with React, Vite, and `@react-three/fiber`, so the whole thing runs client-side — every frame is rendered on your device, and nothing you point the camera at ever leaves it.

---

## 🎬 Live demo

![A placed 3D model floating and spinning in the AR scene](assets/demo.gif)

*A bundled Rubber Duck placed into the scene, floating and slowly rotating in real time — captured straight from the app running in a headless browser.*

**Hosted demo — deploying soon.** In the meantime, the two-command local setup below gets you running in under a minute.

---

## 📷 A peek inside

| Welcome screen | Placing a model | On mobile |
| :---: | :---: | :---: |
| ![Welcome / camera-permission screen](docs/media/welcome.png) | ![AR view with the model picker open](docs/media/ar-helmet.png) | ![Mobile AR view](docs/media/ar-mobile.png) |

> The flat green backdrop in the AR shots is the browser's *simulated* camera feed used for headless screenshots — on a real device that layer is your actual camera.

---

## ✨ Features

- **Real camera passthrough** — uses `getUserMedia` to show your live camera behind a transparent WebGL canvas.
- **Bundled 3D models** — ships with a Rubber Duck, a Fox, a Battle Helmet, and a humble Cube, all stored locally so nothing depends on a link that might rot away. Pick one from the on-screen picker.
- **Tilt-to-aim placement** — device-orientation events drive a trajectory indicator so you can steer where the model drops.
- **Front / rear camera flip** — one tap to switch between selfie and world-facing cameras.
- **One-tap photo capture** — the shutter button composites the live camera feed and the 3D overlay into a single PNG and saves it straight to your downloads, so you can share your scene exactly as it appeared on screen.
- **Immersive fullscreen** — where the browser supports it, a toggle takes the AR view edge-to-edge and hides the browser chrome; it stays in sync even when you leave fullscreen with the Esc key.
- **Graceful fallbacks** — if a model ever fails to load, an error boundary quietly swaps in a friendly spinning cube instead of leaving you with an empty scene.
- **Location-aware** — captures your coordinates on placement (the scaffolding for sharing placements with nearby users lives in the `/testing` AR.js route).
- **Built-in debug panel** — a collapsible readout of browser, WebGL, and permission info for when things get weird.
- **Mobile-first & notch-aware** — controls respect iOS safe-area insets so nothing hides behind the home bar.

---

## 🧰 Prerequisites

You only need two things:

1. **Node.js 18 or newer** — check with `node -v`. Don't have it? Grab it from [nodejs.org](https://nodejs.org/) or install via [nvm](https://github.com/nvm-sh/nvm#installing-and-updating).
2. **npm** — it comes bundled with Node, so if you have Node you're already set (`npm -v` to confirm).

A device with a **camera** (your laptop webcam works great for testing; a phone is where it really shines).

---

## 🚀 Getting started

Copy-paste, top to bottom:

```sh
# 1. Clone the repository
git clone https://github.com/waleedsworld/camera-augmented-encounters.git

# 2. Hop into the project
cd camera-augmented-encounters

# 3. Install the dependencies (grab a coffee ☕)
npm install

# 4. Fire up the dev server
npm run dev
```

Vite will print a local URL (usually `http://localhost:8080`). Open it, click **Start AR Experience**, and allow camera access when your browser asks.

> **Heads-up:** Camera access requires a *secure context*. `localhost` counts as secure, so local dev just works. If you serve the built site from another machine or IP, you'll need HTTPS for the camera to turn on.

### Building for production

```sh
npm run build     # outputs a static site into dist/
npm run preview   # serve the built site locally to sanity-check it
```

The result in `dist/` is a fully static bundle — drop it on any static host (Netlify, Vercel, Cloudflare Pages, GitHub Pages, an S3 bucket…).

---

## 🕹️ Usage

1. **Grant camera access.** On the welcome screen, hit **Start AR Experience** and approve the browser's camera prompt. Your live feed fills the screen.
2. **Pick a model.** Open the on-screen **Place a Model** picker and choose the Duck, Fox, Battle Helmet, or Cube.
3. **Aim.** Tilt your device — a trajectory indicator shows where the model will land.
4. **Place it.** Tap **Place here**; the model drops into the scene and floats gently in place. Walk around it, get closer, change your angle.
5. **Flip the camera** any time with the flip control to switch between the front and rear cameras.
6. **Peek under the hood.** Expand the debug panel to see live browser, WebGL, and permission diagnostics — handy when a device misbehaves.

> Want to experiment with marker/location-based AR? Visit the `/testing` route, which loads AR.js + A-Frame on demand for a more traditional world-anchored experience.

---

## 🗂️ Project structure

```
src/
├─ components/
│  ├─ Camera.tsx           # live camera <video> passthrough
│  ├─ ARScene.tsx          # the @react-three/fiber canvas + model + error boundary
│  ├─ ModelPlacement.tsx   # orientation/geolocation tracking + placement logic
│  ├─ ModelSelector.tsx    # the on-screen "Place a Model" picker
│  ├─ ModelControls.tsx    # scale / adjust controls for the placed model
│  ├─ CameraControls.tsx   # flip-camera controls
│  ├─ PermissionRequest.tsx# camera-permission gate + guidance
│  └─ ui/                  # shadcn-ui primitives
├─ lib/
│  └─ models.ts            # the catalogue of bundled GLB models
├─ pages/
│  ├─ Index.tsx            # main AR experience
│  ├─ Testing.tsx          # experimental AR.js / location-based route
│  └─ NotFound.tsx
└─ main.tsx
public/
└─ models/                 # bundled .glb assets
```

### How it fits together

```
 Camera feed (getUserMedia)          Device sensors
   │                                    │  orientation · geolocation
   ▼                                    ▼
 <Camera/>  ──background──►  <ARScene/> ◄──aim/place── <ModelPlacement/>
                                 │
                                 ▼
                        @react-three/fiber
                          three.js · WebGL
                                 │
                                 ▼
                     transparent canvas over the feed
```

---

## 🛠️ Tech stack

- **[Vite](https://vitejs.dev/)** + **React 18** + **TypeScript**
- **[@react-three/fiber](https://docs.pmnd.rs/react-three-fiber)** & **[drei](https://github.com/pmndrs/drei)** for the WebGL scene
- **[@react-three/xr](https://github.com/pmndrs/xr)** for WebXR primitives
- **[three.js](https://threejs.org/)** under the hood
- **[AR.js](https://ar-js-org.github.io/AR.js-Docs/)** + **[A-Frame](https://aframe.io/)** on the experimental `/testing` route
- **[Tailwind CSS](https://tailwindcss.com/)** + **[shadcn/ui](https://ui.shadcn.com/)** for the interface
- **[lucide-react](https://lucide.dev/)** icons and **[sonner](https://sonner.emilkowal.ski/)** toasts

---

## 🧭 Tips & troubleshooting

- **Camera won't start?** Make sure no other app is holding the camera, and that you granted permission (check the little camera icon in your browser's address bar).
- **Black or empty scene?** Your GPU may have lost the WebGL context — a page refresh usually revives it.
- **Model looks tiny or huge?** Each model ships with a sensible default scale; the `/testing` route and in-scene controls let you nudge it.
- **Serving over the network?** Remember the camera needs HTTPS anywhere that isn't `localhost`.

---

## 🤝 Contributing

Issues and pull requests are welcome. If you are adding a model, drop the `.glb` into `public/models/` and register it in `src/lib/models.ts` with a sensible `defaultScale`. Please run `npm run lint` and `npm run build` before opening a PR so the tree stays green.

---

## 📄 License & assets

The application code is free for you to learn from and build on. The bundled `.glb` files come from the [Khronos glTF Sample Assets](https://github.com/KhronosGroup/glTF-Sample-Assets) collection and are used under their respective permissive licenses.

Made with curiosity and a lot of `console.log` by **Waleed Ajmal**.
