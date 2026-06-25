import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ModelSelector } from "./ModelSelector";
import { MODELS } from "@/lib/models";

describe("ModelSelector", () => {
  it("renders a button for every catalogue model", () => {
    render(
      <ModelSelector
        onPlaceModel={() => {}}
        selectedModelId={MODELS[0].id}
        onSelectModel={() => {}}
      />
    );
    for (const model of MODELS) {
      expect(
        screen.getByRole("button", { name: model.name })
      ).toBeInTheDocument();
    }
  });

  it("calls onSelectModel with the chosen model", async () => {
    const onSelectModel = vi.fn();
    const target = MODELS[1];
    render(
      <ModelSelector
        onPlaceModel={() => {}}
        selectedModelId={MODELS[0].id}
        onSelectModel={onSelectModel}
      />
    );
    await userEvent.click(screen.getByRole("button", { name: target.name }));
    expect(onSelectModel).toHaveBeenCalledTimes(1);
    expect(onSelectModel).toHaveBeenCalledWith(target);
  });

  it("fires onPlaceModel when the place button is pressed", async () => {
    const onPlaceModel = vi.fn();
    render(
      <ModelSelector
        onPlaceModel={onPlaceModel}
        selectedModelId={MODELS[0].id}
        onSelectModel={() => {}}
      />
    );
    await userEvent.click(screen.getByRole("button", { name: /place here/i }));
    expect(onPlaceModel).toHaveBeenCalledTimes(1);
  });
});
