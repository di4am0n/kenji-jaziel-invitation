// All invitation details in one place — edit these to update the whole page.
export const invitation = {
  firstName: "Kenji",
  lastName: "Jaziel",
  fullName: "Kenji Jaziel",
  parents: "[PARENTS' NAMES]",
  date: "DAY, DATE",
  ceremonyTime: "CEREMONY TIME",
  church: {
    name: "CHURCH NAME",
    address: "CHURCH ADDRESS",
  },
  reception: {
    name: "RECEPTION VENUE",
    address: "RECEPTION ADDRESS",
    time: "RECEPTION TIME",
  },
  verse: {
    text: "Every good and perfect gift is from above.",
    ref: "James 1:17",
  },
  godfathers: [
    "[NINONG NAME 1]",
    "[NINONG NAME 2]",
    "[NINONG NAME 3]",
    "[NINONG NAME 4]",
    "[NINONG NAME 5]",
  ],
  godmothers: [
    "[NINANG NAME 1]",
    "[NINANG NAME 2]",
    "[NINANG NAME 3]",
    "[NINANG NAME 4]",
    "[NINANG NAME 5]",
  ],
};

export const sections = [
  { id: "who", label: "Who" },
  { id: "what", label: "What" },
  { id: "when", label: "When" },
  { id: "where", label: "Where" },
  { id: "why", label: "Why" },
  { id: "godparents", label: "Godparents" },
  { id: "gifts", label: "Gifts" },
] as const;

export function mapsUrl(place: string, address: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${place}, ${address}`)}`;
}
