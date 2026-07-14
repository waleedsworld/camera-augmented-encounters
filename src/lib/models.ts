// Bundled 3D models shipped with the app. Using local GLB files means the AR
// experience works offline and never depends on a temporary hosting URL that
// might expire. All assets come from the Khronos glTF Sample Assets set
// (permissively licensed for use and study).

export interface ModelOption {
  id: string;
  name: string;
  url: string;
  /** A sensible starting scale so the model shows up at a friendly size. */
  defaultScale: number;
}

export const MODELS: ModelOption[] = [
  { id: "duck", name: "Rubber Duck", url: "/models/Duck.glb", defaultScale: 1 },
  { id: "fox", name: "Fox", url: "/models/Fox.glb", defaultScale: 0.03 },
  { id: "helmet", name: "Battle Helmet", url: "/models/DamagedHelmet.glb", defaultScale: 1 },
  { id: "box", name: "Cube", url: "/models/Box.glb", defaultScale: 1 },
];

export const DEFAULT_MODEL = MODELS[0];
