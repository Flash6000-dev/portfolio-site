import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ExperienceStack, keyContributions } from "@/components/site/ExperienceStack";
import { earlier, roles } from "@/lib/profile-data";

beforeEach(() => {
  vi.stubGlobal("IntersectionObserver", class { observe() {} disconnect() {} });
});
afterEach(() => { cleanup(); vi.unstubAllGlobals(); vi.useRealTimers(); });

describe("Container interactions and original contributions", () => {
  it("renders the selected original points word for word in the original order", () => {
    const { container } = render(<ExperienceStack />);
    const articles = container.querySelectorAll("article");
    [...roles, ...earlier].forEach((role, index) => {
      const article = articles[index];
      if (!article) throw new Error("Missing original role container");
      expect(Array.from(article.querySelectorAll(".container-point"), (item) => item.textContent)).toEqual(keyContributions(role));
    });
  });
  it("toggles by activation and allows only one open container", () => {
    render(<ExperienceStack />);
    const buttons = screen.getAllByRole("button");
    const first = buttons[0];
    const second = buttons[1];
    if (!first || !second) throw new Error("Missing container buttons");
    fireEvent.click(first);
    expect(first).toHaveAttribute("aria-expanded", "true");
    fireEvent.click(second);
    expect(first).toHaveAttribute("aria-expanded", "false");
    expect(second).toHaveAttribute("aria-expanded", "true");
    fireEvent.click(second);
    expect(second).toHaveAttribute("aria-expanded", "false");
  });
  it("waits 150 ms before mouse opening and closing", () => {
    vi.useFakeTimers();
    vi.stubGlobal("matchMedia", () => ({ matches: true }));
    vi.stubGlobal("PointerEvent", class extends MouseEvent { pointerType = "mouse"; });
    const { container } = render(<ExperienceStack />);
    const article = container.querySelector("article");
    if (!article) throw new Error("Missing container");
    const button = within(article).getByRole("button");
    fireEvent.pointerEnter(article);
    act(() => vi.advanceTimersByTime(149));
    expect(button).toHaveAttribute("aria-expanded", "false");
    act(() => vi.advanceTimersByTime(1));
    expect(button).toHaveAttribute("aria-expanded", "true");
    fireEvent.pointerLeave(article);
    act(() => vi.advanceTimersByTime(149));
    expect(button).toHaveAttribute("aria-expanded", "true");
    act(() => vi.advanceTimersByTime(1));
    expect(button).toHaveAttribute("aria-expanded", "false");
  });
});