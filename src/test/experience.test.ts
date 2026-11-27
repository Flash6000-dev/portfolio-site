import { describe, expect, it } from "vitest";
import { earlier, roles } from "@/lib/profile-data";
import { containerCode, experienceRoles, keyContributions } from "@/components/site/ExperienceStack";

describe("Original experience data", () => {
  it("keeps every role in original order", () => {
    expect(experienceRoles).toEqual([...roles, ...earlier]);
    expect(experienceRoles).toHaveLength(9);
  });
  it("keeps all six original Agility contributions rather than its four key summaries", () => {
    const agility = experienceRoles.find((role) => role.org === "Agility Logistics");
    expect(agility?.points).toHaveLength(6);
    expect(agility?.points[0]).toBe("Launched the Dubai Ocean Department and CFS operations from scratch.");
    expect(agility?.points[1]).toBe("Managed 40 employees with departmental P&L responsibility.");
  });
  it("limits home contributions to four while retaining shorter original lists", () => {
    expect(experienceRoles.map((role) => keyContributions(role).length)).toEqual([4, 4, 3, 4, 4, 4, 4, 2, 1]);
    for (const role of experienceRoles) {
      const selected = keyContributions(role);
      expect(selected.length).toBeLessThanOrEqual(4);
      expect(selected).toEqual(role.points.filter((point) => selected.includes(point)));
    }
  });
  it("prioritises original Agility launches, leadership and measurable business impact", () => {
    const agility = roles[5];
    if (!agility) throw new Error("Missing Agility role");
    expect(keyContributions(agility)).toEqual([
      "Launched the Dubai Ocean Department and CFS operations from scratch.",
      "Managed 40 employees with departmental P&L responsibility.",
      "Led the 2009 project to open a Jebel Ali Free Zone Container Freight Station, positioning Dubai as an LCL hub for the Middle East and Africa.",
      "Met the 12% net-margin target and grew TEU by 20%.",
    ]);
  });
  it("derives codes only from each company and existing years", () => {
    const agility = roles[5];
    const current = roles[0];
    const origin = earlier[2];
    if (!agility || !current || !origin) throw new Error("Missing original roles");
    expect(containerCode(agility)).toBe("AGIL 2005–2010");
    expect(containerCode(current)).toBe("CHRO 2025–Present");
    expect(containerCode(origin)).toBe("ITCL 1995–1996");
  });
});
