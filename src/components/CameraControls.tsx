
import { Button } from "@/components/ui/button";
import { Camera, CameraOff, FlipHorizontal } from "lucide-react";

interface CameraControlsProps {
  isFrontCamera: boolean;
  onFlipCamera: () => void;
}

export const CameraControls = ({ isFrontCamera, onFlipCamera }: CameraControlsProps) => {
  return (
    <div
      className="flex gap-4 rounded-full bg-black/20 p-4 backdrop-blur-lg"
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
      <Button
        variant="ghost"
        size="icon"
        className="rounded-full bg-white/10 hover:bg-white/20 focus-visible:ring-white/70"
        aria-label={isFrontCamera ? "Front camera active" : "Rear camera active"}
        title={isFrontCamera ? "Front camera active" : "Rear camera active"}
      >
        {isFrontCamera ? (
          <CameraOff className="h-6 w-6 text-white" aria-hidden="true" />
        ) : (
          <Camera className="h-6 w-6 text-white" aria-hidden="true" />
        )}
      </Button>
    </div>
  );
};
