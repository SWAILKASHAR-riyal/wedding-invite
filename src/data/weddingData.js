// ============================================================
//  EDIT THIS FILE ONLY — every name, date and detail on the
//  invitation comes from here. No need to touch the components.
// ============================================================

export const wedding = {
  // ---------- Couple ----------
  groom: {
    name: "Aadarsh Zaib",
    parents: "Son of Mr. & Mrs. Mohammad Shahzad Khan" // add / remove lines freely
  },
  bride: {
    name: "Kainat Qadeer",
    parents: "Daughter of Mr. & Mrs. Qadeer Ahmed"
  },
  tagline: "We're getting married",

  // ---------- Welcome message ----------
  // {groom} and {bride} are replaced automatically
  welcome:
    "We are honored to welcome you to the wedding ceremony of Aadarsh Zaib & Kainat Qadeer. As they begin their journey together in faith and love, we thank you for being part of this blessed occasion",

  // ---------- Main wedding date (YYYY-MM-DDTHH:MM, 24h, local time) ----------
  dateISO: "2026-12-20T12:00:00",
  durationHours: 4, // used for the "Save the Date" calendar file

  // ---------- Venue ----------
  venue: {
    name: "Zircon Marquee",
    address: "Address: Plot no.1, Zircon Marquee, Islamabad Expy, near barqi Pso pump, Nawaz, Islamabad, 45570",
    mapQuery: "Zircon Marquee, Islamabad", // what Google Maps searches for
  },

  // ---------- Program timeline ----------
  timeline: [
    { title: "Guest Arrival", when: "2026-12-20T12:00", note: "We welcome you.. ♥" },
    { title: "Wedding Ceremony", when: "2026-12-20T13:30", note: "Your presence means a lot!" },
    { title: "Reception", when: "2026-12-20T14:30", note: "" },
  ],

  // ---------- Dress code ----------
  dressCode: [
    { who: "Women", text: "Wear smiles:)" },
    { who: "Men", text: "Suit or traditional formal wear" },
  ],

  // ---------- Pre-wedding events ----------
  preWedding: [
    { title: "Mahendi", when: "2026-11-28T20:30", place: "At Bride's House" },
    { title: "Haldi", when: "2026-11-29T20:00", place: "At Groom's House" },
  ],

  // ---------- Info sections ----------
  transportation:
    "Shuttle service will be available from the city center to the venue. Pickup point: Central Station at 3:30 PM.",
  accommodation:
    "We have arranged special rates at The Grand Palace Hotel (5 minutes from the venue). Use code WEDDING2026 when booking.",
  gifts:
    "Your love, blessings, and presence are the greatest gifts we could ever ask for.",

  // ---------- RSVP (opens WhatsApp with a ready-made message) ----------
  rsvp: {
    text: "Kindly let us know if you will be joining us.",
    // Country code + number, no "+", no spaces, no leading 0.
    // Pakistan example: 0317 9986668  ->  923179986668
    // TODO: put the real BRIDE number below (92XXXXXXXXXX is a placeholder) and
    // check that the groom number is correct, before sharing the link.
    brideNumber: "923145317818",
    groomNumber: "923179986668",
  },

  footerLine: "With love, the families of Mohammad Shahzad Khan and Qadeer Ahmed",

  // ---------- Optional photos & music ----------
  // Leave as null / [] to use the built-in illustrations.
  // Put files in /public and write the path starting with "/"
  images: {
    garden: null, // e.g. "/images/garden.png"  (transparent PNG, fountain garden)
    coverTexture: null, // e.g. "/images/cover-green.jpg"  (green embossed texture)
    gallery: [
    "/images/gallery/1.jpeg",
    "/images/gallery/2.jpeg",
    "/images/gallery/3.jpeg",
    "/images/gallery/4.jpeg"
    ], // e.g. ["/images/gallery/1.jpg", "/images/gallery/2.jpg"]
  },
  music: "/audio/music.mp3", // put an mp3 at public/audio/music.mp3, or set to null
};
