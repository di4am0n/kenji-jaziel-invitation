import giftDiapers from "@/assets/gift-diapers.png";
import giftClothes from "@/assets/gift-clothes.png";
import giftMoney from "@/assets/gift-money.png";
import giftWipes from "@/assets/gift-wipes.png";

// All invitation details in one place — edit these to update the whole page.
export const invitation = {
  firstName: "Kenji",
  lastName: "Jaziel",
  fullName: "Kenji Jaziel",
  parents: "Jessebel & Benjie",
  date: "Saturday, JANUARY 9, 2027",
  ceremonyTime: "9:30 AM",
  // Exact start / end used by the countdown and "Add to calendar".
  // Saturday, January 9, 2027 — ceremony 9:30 AM, reception from 12:00 NN.
  startsAt: "2027-01-09T09:30:00+08:00",
  endsAt: "2027-01-09T17:00:00+08:00",
  church: {
    name: "Salvacion Barangay Chapel",
    address: "Salvacion, Baao, Camarines Sur",
    // Exact pin from the Google Maps link you sent (Salvacion, Baao, Camarines Sur).
    lat: 13.4623477,
    lng: 123.3776472,
  },
  reception: {
    name: "Belches - Batan Residence",
    address: "Zone 2, Salvacion, Baao, Camarines Sur",
    time: "12:00 NN",
    // Exact pin from the Google Maps link you sent (maps.app.goo.gl/cz6wyrA2j7CwQ2RA6).
    lat: 13.4594914,
    lng: 123.3756457,
  },
  verse: {
    text: "Every good and perfect gift is from above.",
    ref: "James 1:17",
  },
  rsvp: {
    // Phone number guests send their RSVP to, with country code and no "+" (e.g. "639171234567").
    // Leave empty and guests will pick who to send it to.
    phone: "639381825113", // text messages (SMS)
    whatsapp: "639630953851", // WhatsApp replies
    deadline: "Kindly let us know on or before January 5, 2027",
  },
  // Ninong / ninang lists — written first name first and sorted A–Z by first name.
  godfathers: [
    "Christian Jade Zate",
    "Don John Daryl Curativo",
    "Jerry Mhie Neri",
    "John Michael Magsipoc",
    "Jonel Daza",
    "Lei Talaguit",
    "Malvin Villaflor",
    "Ron Hedwig Zape",
    "Ron Villaluz",
  ],
  godmothers: [
    "Daryl Ruby Buena",
    "Demelyn Condat",
    "Elmeerajh Judavar",
    "Jahn Alexa Bagayawa",
    "Jelina Baracena",
    "Josephine Tanay",
    "Rogene Brizuela",
    "Sheine Joy Landagan",
  ],
  // Attire color palette for ninong & ninang — soft blues that match the invite theme.
  attire: {
    palette: [
      { name: "Baby Blue", hex: "#BFDBFE" },
      { name: "Powder Blue", hex: "#D6E6F7" },
      { name: "Dusty Blue", hex: "#8EAECF" },
      { name: "Deep Navy", hex: "#1E3A5F" },
    ],
  },
  // Add a shop / registry link to any gift to show a "See ideas" button on its card.
  gifts: [
    { img: giftMoney, label: "Monetary gift", link: "" },
    { img: giftClothes, label: "Baby clothes\n(6 to 12 months)", link: "" },
    { img: giftDiapers, label: "Unilove Diaper\n(sizes M-L)", link: "" },
    { img: giftWipes, label: "Unilove unscented\nbaby wipes", link: "" },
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
