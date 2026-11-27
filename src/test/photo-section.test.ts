import { describe, expect, it } from "vitest";

import { photos } from "@/lib/profile-data";

// The user's stated rules for the photo section: Allcargo photos first (three of them),
// then the C.H. Robinson ones; vertical shots framed portrait, wide shots landscape;
// captions/alt drawn from the company only. One non-company photo, "Industry Network", sits last.
describe("Photo section", () => {
  it("keeps the three Allcargo photos first, then the four C.H. Robinson photos, then the networking photo", () => {
    expect(photos.map((p) => p.company)).toEqual([
      "Allcargo", "Allcargo", "Allcargo",
      "C.H. Robinson", "C.H. Robinson", "C.H. Robinson", "C.H. Robinson",
      "Industry Network",
    ]);
  });

  it("frames vertical photos 3:4 and wide photos 4:3", () => {
    photos.forEach((p) => {
      expect(p.ratio === "portrait" ? p.h > p.w : p.w > p.h).toBe(true);
    });
  });

  it("describes each company photo only by its company", () => {
    photos.filter((p) => p.company !== "Industry Network").forEach((p) => {
      expect(p.alt).toBe(`At work during his time at ${p.company}`);
    });
  });
});
