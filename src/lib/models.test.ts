import { describe, it, expect } from "vitest";
import { MODELS, DEFAULT_MODEL } from "./models";

describe("MODELS catalogue", () => {
  it("ships at least one model", () => {
    expect(MODELS.length).toBeGreaterThan(0);
  });

  it("uses unique ids", () => {
    const ids = MODELS.map((m) => m.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("points every model at a local .glb asset", () => {
    for (const model of MODELS) {
      expect(model.url).toMatch(/^\/models\/.+\.glb$/);
    }
  });

  it("gives every model a positive default scale", () => {
    for (const model of MODELS) {
      expect(model.defaultScale).toBeGreaterThan(0);
    }
  });

  it("gives every model a non-empty display name", () => {
    for (const model of MODELS) {
      expect(model.name.trim().length).toBeGreaterThan(0);
    }
  });
});

describe("DEFAULT_MODEL", () => {
  it("is the first catalogue entry", () => {
    expect(DEFAULT_MODEL).toBe(MODELS[0]);
  });

  it("is a member of the catalogue", () => {
    expect(MODELS).toContain(DEFAULT_MODEL);
  });
});
