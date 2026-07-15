
import { Button } from "@/components/ui/button";
import {
  Camera,
  Circle,
  FlipHorizontal,
  Maximize,
  Minimize,
} from "lucide-react";

interface CameraControlsProps {
  isFrontCamera: boolean;
  onFlipCamera: () => void;
  /** Grab a still of the current camera + 3D overlay. */
  onCapture: () => void;
  /** Whether a capture is currently being composited/encoded. */
  isCapturing?: boolean;
  /** Fullscreen support is feature-detected; the toggle hides when absent. */
  isFullscreen?: boolean;
  isFullscreenSupported?: boolean;
  onToggleFullscreen?: () => void;
}

export const CameraControls = ({
  isFrontCamera,
  onFlipCamera,
  onCapture,
  isCapturing = false,
  isFullscreen = false,
  isFullscreenSupported = false,
  onToggleFullscreen,
}: CameraControlsProps) => {
  return (
    <div
      className="flex items-center gap-4 rounded-full bg-black/20 p-4 backdrop-blur-lg"
      role="toolbar"
      aria-label="Camera controls"
    >
      <Button
        variant="ghost"
        size="icon"
        className="rounded-full bg-white/10 hover:bg-white/20 focus-visible:ring-white/70"
        onClick={onFlipCamera}
        aria-label={isFrontCamera ? "Switch to rear camera" : "Switch to front camera"}
        title="Flip camera"
      >
        <FlipHorizontal className="h-6 w-6 text-white" aria-hidden="true" />
      </Button>

      {/* Shutter — composites the live feed and WebGL scene into a PNG. The
          camera glyph sits inside a ring to read as a familiar shutter button. */}
      <Button
        variant="ghost"
        size="icon"
        className="relative h-14 w-14 rounded-full bg-white/10 hover:bg-white/20 focus-visible:ring-white/70 disabled:opacity-60"
        onClick={onCapture}
        disabled={isCapturing}
        aria-label="Capture photo"
        title="Capture photo"
      >
        <Circle className="absolute h-12 w-12 text-white" strokeWidth={1.5} aria-hidden="true" />
        <Camera
          className={`h-6 w-6 text-white ${isCapturing ? "animate-pulse" : ""}`}
          aria-hidden="true"
        />
      </Button>

      {isFullscreenSupported && (
        <Button
          variant="ghost"
          size="icon"
          className="rounded-full bg-white/10 hover:bg-white/20 focus-visible:ring-white/70"
          onClick={onToggleFullscreen}
          aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
          title={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
        >
          {isFullscreen ? (
            <Minimize className="h-6 w-6 text-white" aria-hidden="true" />
          ) : (
            <Maximize className="h-6 w-6 text-white" aria-hidden="true" />
          )}
        </Button>
      )}
    </div>
  );
};
