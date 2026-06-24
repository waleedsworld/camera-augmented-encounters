# AR Encounters 📸✨

> Point your camera at the world, drop a 3D model into it, and walk around your creation — all from a browser tab. No app store, no headset, no fuss.

**AR Encounters** is a lightweight, browser-based augmented-reality playground. It grabs your device camera, overlays a live WebGL scene on top of the feed, and lets you place bundled 3D models into the room. Tilt your phone to aim, tap **Place here**, and the model lands in your scene with a little floating-and-spinning flourish. It is built with React, Vite, and `@react-three/fiber`, so the whole thing runs client-side.

---

## 🎬 Live demo

**Live demo — deploying soon.** In the meantime, the two-command local setup below gets you running in under a minute.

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

## 🗂️ Project structure

```
src/
├─ components/
│  ├─ Camera.tsx           # live camera <video> passthrough
│  ├─ ARScene.tsx          # the @react-three/fiber canvas + model + error boundary
│  ├─ ModelPlacement.tsx   # orientation/geolocation tracking + placement logic
│  ├─ ModelSelector.tsx    # the on-screen "Place a Model" picker
│  ├─ CameraControls.tsx   # flip-camera controls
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

---

## 🛠️ Tech stack

- **[Vite](https://vitejs.dev/)** + **React 18** + **TypeScript**
- **[@react-three/fiber](https://docs.pmnd.rs/react-three-fiber)** & **[drei](https://github.com/pmndrs/drei)** for the WebGL scene
- **[three.js](https://threejs.org/)** under the hood
- **[Tailwind CSS](https://tailwindcss.com/)** + **[shadcn/ui](https://ui.shadcn.com/)** for the interface
- **[lucide-react](https://lucide.dev/)** icons and **[sonner](https://sonner.emilkowal.ski/)** toasts

---

## 🧭 Tips & troubleshooting

- **Camera won't start?** Make sure no other app is holding the camera, and that you granted permission (check the little camera icon in your browser's address bar).
- **Black or empty scene?** Your GPU may have lost the WebGL context — a page refresh usually revives it.
- **Model looks tiny or huge?** Each model ships with a sensible default scale; the `/testing` route and in-scene controls let you nudge it.

---

## 📄 License & assets

The application code is free for you to learn from and build on. The bundled `.glb` files come from the [Khronos glTF Sample Assets](https://github.com/KhronosGroup/glTF-Sample-Assets) collection and are used under their respective permissive licenses.

Made with curiosity and a lot of `console.log` by **Waleed Ajmal**.
