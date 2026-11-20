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
  date: "Saturday, JANUARY 9, 2027",
  ceremonyTime: "9:30 AM",
  // Exact start / end used by the countdown and "Add to calendar".
  // PLACEHOLDER — replace with the real date & time (keep the +08:00 time-zone offset).
  startsAt: "2026-12-27T10:00:00+08:00",
  endsAt: "2026-12-27T15:00:00+08:00",
  church: {
    name: "Salvacion Barangay Chapel",
    address: "Salvacion, Baao, Camarines Sur",
    // Exact pin from the Google Maps link you sent (Salvacion, Baao, Camarines Sur).
    lat: 13.4623477,
    lng: 123.3776472,
  },
  reception: {
    name: "RECEPTION VENUE",
    address: "Zone 2, Salvacion, Baao, Camarines Sur",
    time: "12:00 NN",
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

// Live Google map shown inside the invitation (no API key needed).
export function mapsEmbedUrl(lat: number, lng: number, zoom = 17) {
  return `https://maps.google.com/maps?q=${lat},${lng}&z=${zoom}&output=embed`;
}

// "Get directions" straight to the exact pin.
export function mapsDirUrl(lat: number, lng: number) {
  return `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
}

// Open the exact pin in the Google Maps app / website.
export function mapsPinUrl(lat: number, lng: number) {
  return `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
}
