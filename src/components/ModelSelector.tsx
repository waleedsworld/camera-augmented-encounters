import React from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { MODELS, ModelOption } from "@/lib/models";

interface ModelSelectorProps {
  onPlaceModel: () => void;
  selectedModelId: string;
  onSelectModel: (model: ModelOption) => void;
}

export const ModelSelector: React.FC<ModelSelectorProps> = ({
  onPlaceModel,
  selectedModelId,
  onSelectModel,
}) => {
  return (
    <Card
      className="absolute right-4 top-[max(1rem,env(safe-area-inset-top))] w-44 max-w-[45vw] border border-white/20 bg-black/80 p-4 text-white backdrop-blur-lg"
      role="region"
      aria-label="Model picker"
    >
      <h2 className="mb-2 text-base font-bold">Place a Model</h2>

      <div className="mb-3 grid grid-cols-2 gap-2" role="group" aria-label="Available models">
        {MODELS.map((model) => (
          <Button
            key={model.id}
            variant={model.id === selectedModelId ? "default" : "outline"}
            size="sm"
            aria-pressed={model.id === selectedModelId}
            className={
              model.id === selectedModelId
                ? "h-auto whitespace-normal bg-white py-1.5 text-xs text-black hover:bg-gray-200 focus-visible:ring-white/70"
                : "h-auto whitespace-normal border-white/30 bg-transparent py-1.5 text-xs text-white hover:bg-white/10 focus-visible:ring-white/70"
            }
            onClick={() => onSelectModel(model)}
          >
            {model.name}
          </Button>
        ))}
      </div>

      <p className="mb-3 text-[11px] leading-tight text-gray-300">
        Tilt your device to aim, then drop it into the scene.
      </p>

      <Button
        className="w-full bg-white text-black hover:bg-gray-200"
        onClick={onPlaceModel}
      >
        Place here
      </Button>
    </Card>
  );
};
