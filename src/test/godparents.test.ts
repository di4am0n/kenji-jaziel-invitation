import { describe, expect, it } from "vitest";
import { invitation } from "@/lib/invitation";

// Ninong / ninang names are written first name first and sorted A–Z by first name.
describe("godparent lists", () => {
  it("lists the nine ninongs, first name first, in the agreed order", () => {
    expect(invitation.godfathers).toEqual([
      "Christian Jade Zate",
      "Don John Daryl Curativo",
      "Jerry Mhie Neri",
      "John Michael Magsipoc",
      "Jonel Daza",
      "Lei Talaguit",
      "Malvin Villaflor",
      "Ron Hedwig Zape",
      "Ron Villaluz",
    ]);
  });

  it("lists the eight ninangs, first name first, in the agreed order", () => {
    expect(invitation.godmothers).toEqual([
      "Daryl Ruby Buena",
      "Demelyn Condat",
      "Elmeerajh Judavar",
      "Jelina Baracena",
      "John Alexa Bagayawa",
      "Josephine Tanay",
      "Rogene Brizuela",
      "Sheine Joy Landagan",
    ]);
  });

  it("keeps both lists sorted alphabetically by first name", () => {
    const firstNames = (names: string[]) => names.map((n) => n.split(" ")[0]?.toLowerCase() ?? "");
    for (const names of [invitation.godfathers, invitation.godmothers]) {
      expect(firstNames(names)).toEqual([...firstNames(names)].sort());
    }
  });
});
