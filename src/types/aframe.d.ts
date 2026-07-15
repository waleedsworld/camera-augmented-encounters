// Type declarations for A-Frame elements. A-Frame primitives accept arbitrary
// component attributes, so each element is typed as an open string-keyed record
// of props. Kept ambient (no imports) so the JSX/Window augmentations stay global.
type AFrameElement = Record<string, unknown>;

declare namespace JSX {
  interface IntrinsicElements {
    'a-scene': AFrameElement;
    'a-entity': AFrameElement;
    'a-camera': AFrameElement;
    'a-box': AFrameElement;
    'a-sphere': AFrameElement;
    'a-cursor': AFrameElement;
    'a-sky': AFrameElement;
    'a-plane': AFrameElement;
    'a-text': AFrameElement;
    'a-assets': AFrameElement;
    'a-asset-item': AFrameElement;
  }
}

// Declare global AR.js and A-Frame variables that might be used
interface Window {
  AFRAME: unknown;
  THREEx: {
    ArToolkitContext: {
      baseURL: string;
    };
  };
}
