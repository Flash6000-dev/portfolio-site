import { describe, expect, it } from "vitest";
import { projectProgress, projectTravel } from "@/lib/project-scroll";

describe("Project rail boundaries", () => {
  it("traverses the actual six-card rail including gaps and both gutters", () => {
    expect(projectTravel(6 * 416 + 5 * 24 + 2 * 120, 1440)).toBe(1416);
    expect(projectTravel(800, 1440)).toBe(0);
  });
  it("starts only after the section reaches the bottom of the fixed navigation", () => {
    expect(projectProgress(4938, 5000, 62, 1416)).toBe(0);
    expect(projectProgress(4900, 5000, 62, 1416)).toBe(0);
    expect(projectProgress(5646, 5000, 62, 1416)).toBe(0.5);
  });
  it("reaches the last card exactly and stays bounded when scrolling in either direction", () => {
    expect(projectProgress(6354, 5000, 62, 1416)).toBe(1);
    expect(projectProgress(7000, 5000, 62, 1416)).toBe(1);
    expect(projectProgress(5292, 5000, 62, 1416)).toBe(0.25);
    expect(projectProgress(5000, 5000, 62, 0)).toBe(0);
  });
});