import giftDiapers from "@/assets/gift-diapers.png";
import giftClothes from "@/assets/gift-clothes.png";
import giftMoney from "@/assets/gift-money.png";
import giftToys from "@/assets/gift-toys.png";

// All invitation details in one place — edit these to update the whole page.
export const invitation = {
  firstName: "Kenji",
  lastName: "Jaziel",
  fullName: "Kenji Jaziel",
  parents: "Jessebel & Benjie",
  date: "DAY, DATE",
  ceremonyTime: "CEREMONY TIME",
  // Exact start / end used by the countdown and "Add to calendar".
  // PLACEHOLDER — replace with the real date & time (keep the +08:00 time-zone offset).
  startsAt: "2026-12-27T10:00:00+08:00",
  endsAt: "2026-12-27T15:00:00+08:00",
  church: {
    name: "Salvacion Barangay Chapel",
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
  rsvp: {
    // Phone number guests send their RSVP to, with country code and no "+" (e.g. "639171234567").
    // Leave empty and guests will pick who to send it to.
    phone: "",
    deadline: "Kindly let us know by [RSVP DATE]",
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
  // Add a shop / registry link to any gift to show a "See ideas" button on its card.
  gifts: [
    { img: giftMoney, label: "Monetary gift", link: "" },
    { img: giftClothes, label: "Baby clothes & soft blankets", link: "" },
    { img: giftDiapers, label: "Diapers & baby wipes", link: "" },
    { img: giftToys, label: "Age-appropriate baby toys", link: "" },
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
  { id: "rsvp", label: "RSVP" },
] as const;

export function mapsUrl(place: string, address: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${place}, ${address}`)}`;
}

export function wazeUrl(place: string, address: string) {
  return `https://waze.com/ul?q=${encodeURIComponent(`${place}, ${address}`)}&navigate=yes`;
}
