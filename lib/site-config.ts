/**
 * Single source of truth for site-wide business info.
 * Used by metadata, JSON-LD structured data, footer, and contact pages.
 * Update phone/address/hours here once — it propagates everywhere.
 */

export const siteConfig = {
  name: "Rubberstamp Kenya",
  legalName: "Rubberstamp Kenya",
  shortName: "Rubberstamp Kenya",
  url: "https://rubberstamp.co.ke",
  description:
    "Custom rubber stamps and company seals in Nairobi, Kenya. Self-inking stamps, date stamps, heavy-duty stamps, desktop and pocket company seals. 1-hour express delivery in Nairobi, same-day production, nationwide delivery.",
  tagline: "Rubber Stamps & Company Seals in Nairobi, Kenya",
  shortDescription:
    "Trusted rubber stamp maker in Nairobi & Kenya — 1-hour express delivery, same-day production.",

  // Contact / NAP (Name, Address, Phone) — must be identical everywhere for local SEO
  phone: "+254724461246",
  phoneDisplay: "0724 461 246",
  whatsappNumber: "254724461246",
  email: "rubbervent.ke@gmail.com",
  address: {
    streetAddress: "Midtown Plaza, Taveta Road",
    addressLocality: "Nairobi",
    addressRegion: "Nairobi County",
    addressCountry: "KE",
    postalCode: "00100",
  },
  geo: {
    latitude: -1.2841,
    longitude: 36.8233,
  },
  openingHours: [
    { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "08:00", closes: "18:00" },
    { days: ["Saturday"], opens: "09:00", closes: "15:00" },
  ],

  social: {
    // Update with real handles when available
    facebook: "",
    instagram: "",
    linkedin: "",
  },

  keywords: [
    // Core category + location
    "rubber stamps Nairobi",
    "rubber stamps Kenya",
    "company seal Nairobi",
    "company seal Kenya",
    "rubber stamp maker Kenya",
    "rubber stamp maker Nairobi",
    "rubber stamp manufacturers Nairobi",
    "rubber stamp suppliers Kenya",
    "self-inking stamps Nairobi",
    "custom rubber stamp Kenya",
    // Price-intent (high commercial intent searches)
    "rubber stamp price Kenya",
    "rubber stamp prices Nairobi",
    "self inking stamp price Kenya",
    "company seal price Kenya",
    "company seal cost Nairobi",
    "cheap rubber stamps Nairobi",
    // Product/shape specific
    "date stamp Nairobi",
    "dater stamp Kenya",
    "pocket stamp Kenya",
    "heavy duty stamp Kenya",
    "round rubber stamp Kenya",
    "oval rubber stamp Kenya",
    "rectangular rubber stamp Kenya",
    "wooden rubber stamp Kenya",
    "desktop company seal Kenya",
    "pocket company seal Kenya",
    "embossing seal Kenya",
    "logo stamp Nairobi",
    // Profession-specific (real search behaviour from advocates, notaries, etc.)
    "advocate stamp Kenya",
    "commissioner for oaths stamp",
    "notary stamp Kenya",
    "company stamp for business registration Kenya",
    // Local/near-me intent
    "rubber stamp shop Nairobi CBD",
    "rubber stamp shop near me",
    "company seal near me Nairobi",
    "same day rubber stamp Nairobi",
  ],
} as const;

export const whatsappLink = (message: string) =>
  `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
