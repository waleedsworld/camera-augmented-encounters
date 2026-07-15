import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { ModelControls } from "./ModelControls";

const position = { x: 0, y: 0, z: 0 };

describe("ModelControls", () => {
  it("renders a scale control and one slider per position axis", () => {
    render(
      <ModelControls
        scale={1}
        onScaleChange={() => {}}
        position={position}
        onPositionChange={() => {}}
      />
    );

    expect(screen.getByText("Scale")).toBeInTheDocument();
    expect(screen.getByText("Position X")).toBeInTheDocument();
    expect(screen.getByText("Position Y")).toBeInTheDocument();
    expect(screen.getByText("Position Z")).toBeInTheDocument();

    // scale + x + y + z = 4 sliders
    expect(screen.getAllByRole("slider")).toHaveLength(4);
  });

  it("reflects the current scale value on the scale slider", () => {
    render(
      <ModelControls
        scale={2.5}
        onScaleChange={() => {}}
        position={position}
        onPositionChange={() => {}}
      />
    );
    const sliders = screen.getAllByRole("slider");
    // The first slider is the scale control.
    expect(sliders[0]).toHaveAttribute("aria-valuenow", "2.5");
  });
});
