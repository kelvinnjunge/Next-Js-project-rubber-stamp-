export type ProductCategory = "rubber-stamps" | "company-seals";

export interface Product {
  slug: string;
  category: ProductCategory;
  name: string;
  shortName: string;
  price: number;
  priceLabel: string;
  image: string;
  excerpt: string;
  description: string[];
  features: string[];
  idealFor: string[];
  faq: { question: string; answer: string }[];
  keywords: string[];
}

export const categories: {
  slug: ProductCategory;
  name: string;
  title: string;
  metaDescription: string;
  intro: string;
  keywords: string[];
}[] = [
  {
    slug: "rubber-stamps",
    name: "Rubber Stamps",
    title: "Rubber Stamps in Nairobi & Kenya | Affordable Prices",
    metaDescription:
      "Shop self-inking rubber stamps in Nairobi and across Kenya — round, oval, and rectangular shapes. Pocket stamps, date stamps, heavy-duty stamps, and custom logo stamps at affordable prices. Same-day production, 1-hour express delivery in Nairobi CBD.",
    intro:
      "Browse our full range of self-inking rubber stamps, available in round, oval, and rectangular shapes, built for offices, schools, hospitals, advocates, commissioners for oaths, and businesses across Kenya. Every stamp is custom-made with your text, logo, or date format and checked for a clean, consistent impression before it leaves our workshop. Looking for rubber stamp prices in Kenya? Browse the range below or message us on WhatsApp for an instant quote.",
    keywords: [
      "rubber stamps Nairobi",
      "rubber stamps Kenya",
      "rubber stamp price Kenya",
      "self inking stamp price Kenya",
      "round rubber stamp Kenya",
      "oval rubber stamp Kenya",
      "advocate stamp Kenya",
      "commissioner for oaths stamp",
      "rubber stamp shop Nairobi CBD",
    ],
  },
  {
    slug: "company-seals",
    name: "Company Seals",
    title: "Company Seal Price Kenya | Desktop & Pocket Seals Nairobi",
    metaDescription:
      "Order an official company seal in Nairobi, Kenya at an affordable price. Desktop and pocket embossing seals for share certificates, contracts, and corporate documents. Fast delivery countrywide.",
    intro:
      "A company seal gives your business documents — share certificates, contracts, and corporate filings — an embossed mark of authenticity. We make desktop and pocket company seals to your company's exact registered name and specifications. Searching for company seal prices in Kenya? Browse our options below, or message us on WhatsApp for a same-day quote.",
    keywords: [
      "company seal Nairobi",
      "company seal Kenya",
      "company seal price Kenya",
      "company seal cost Nairobi",
      "desktop company seal Kenya",
      "pocket company seal Kenya",
      "embossing seal Kenya",
      "company seal near me Nairobi",
    ],
  },
];

export const products: Product[] = [
  {
    slug: "plain-text-rubber-stamp",
    category: "rubber-stamps",
    name: "Plain Text Rubber Stamp",
    shortName: "Plain Text Stamp",
    price: 1200,
    priceLabel: "KSh 1,200",
    image: "/images/plain-text-stamp.jpg",
    excerpt:
      "A self-inking stamp for company name, address, and contact details — built to streamline everyday document handling.",
    description: [
      "A plain text rubber stamp is a self-inking stamp designed specifically for companies and professionals who need to stamp the same information repeatedly: company name, address, phone number, P.O. Box, or PIN number.",
      "It's the most commonly ordered stamp in Nairobi offices because it speeds up paperwork — invoices, receipts, letters, and delivery notes — without anyone reaching for a pen.",
      "Each stamp is custom-set with your exact wording and checked for alignment before dispatch, so every impression comes out sharp and legible.",
    ],
    features: [
      "Self-inking mechanism — no separate ink pad needed",
      "Up to 6 lines of custom text",
      "Choice of ink colour: black, blue, red, or green",
      "Built for thousands of impressions before re-inking",
      "Compact size, fits in a desk drawer",
    ],
    idealFor: ["Small businesses", "Receipt and invoice stamping", "Schools and NGOs", "Retail counters"],
    keywords: ["plain text rubber stamp Kenya", "company name stamp Nairobi", "self inking stamp price Kenya", "business stamp Nairobi"],
    faq: [
      {
        question: "How long does a plain text stamp take to make?",
        answer:
          "Same-day production for orders placed before mid-afternoon. If you're within our 1-hour express zones in Nairobi, we can typically deliver within the hour.",
      },
      {
        question: "Can I change the text later?",
        answer:
          "The rubber die is fixed to the order, but we can produce a fresh die plate with updated text at a small fee — just send us the new wording on WhatsApp.",
      },
    ],
  },
  {
    slug: "self-inking-dater-stamp",
    category: "rubber-stamps",
    name: "Self-Inking Dater Stamp",
    shortName: "Dater Stamp",
    price: 1800,
    priceLabel: "KSh 1,800",
    image: "/images/dater-stamp.jpg",
    excerpt:
      "A self-inking date stamp available in round, oval, and rectangular shapes for clear, professional date impressions.",
    description: [
      "The self-inking dater stamp is available in three shapes — round, oval, and rectangular — so you can pick the design that best fits your business or document type.",
      "Each shape gives a clear, professional date impression, with the date band easy to rotate and update by hand.",
      "Popular with banks, courier offices, schools, and any business that needs to timestamp documents as they're received or processed.",
    ],
    features: [
      "Round, oval, or rectangular die options",
      "Rotating date band, manually adjustable",
      "Self-inking — thousands of clean impressions",
      "Optional company name or 'RECEIVED' / 'PAID' text around the date",
    ],
    idealFor: ["Banks and saccos", "Courier and logistics offices", "Schools", "Procurement departments"],
    keywords: ["dater stamp Kenya", "date stamp Nairobi", "round rubber stamp Kenya", "oval rubber stamp Kenya", "self inking stamp price Kenya"],
    faq: [
      {
        question: "Can I add text along with the date?",
        answer:
          "Yes — common combinations are 'RECEIVED', 'PAID', or your company name circling the date wheel. Tell us what you'd like when you order.",
      },
      {
        question: "How many years does the date band cover?",
        answer:
          "Standard date bands typically run several years ahead before you'd need a replacement band, which we can also supply.",
      },
    ],
  },
  {
    slug: "heavy-duty-stamp",
    category: "rubber-stamps",
    name: "Heavy-Duty Stamp",
    shortName: "Heavy-Duty Stamp",
    price: 4500,
    priceLabel: "KSh 4,500",
    image: "/images/heavy-duty-stamp.jpg",
    excerpt:
      "A durable, high-volume self-inking stamp with a sturdy metal handle, built for businesses that stamp documents all day, every day.",
    description: [
      "The heavy-duty stamp is built for businesses and institutions that stamp documents constantly — courier hubs, large offices, government departments, and busy retail counters.",
      "It features a sturdy metallic handle and a reinforced mechanism designed for durability and precision over a much longer working life than a standard self-inking stamp.",
      "If your stamp is in near-constant use, this is the model that will outlast the wear.",
    ],
    features: [
      "Reinforced metal handle for heavy daily use",
      "Large stamping area for logos and detailed text",
      "Higher ink capacity than standard self-inking stamps",
      "Built for high-volume offices",
    ],
    idealFor: ["High-volume offices", "Government departments", "Logistics and courier hubs", "Large retail chains"],
    keywords: ["heavy duty stamp Kenya", "heavy duty rubber stamp Nairobi", "office rubber stamp Kenya"],
    faq: [
      {
        question: "What makes this different from a standard self-inking stamp?",
        answer:
          "It uses a reinforced housing and handle plus a larger ink reservoir, so it holds up better under constant daily stamping than a standard-size stamp.",
      },
    ],
  },
  {
    slug: "time-and-dater-stamp",
    category: "rubber-stamps",
    name: "Time & Dater Stamp",
    shortName: "Time & Dater",
    price: 3000,
    priceLabel: "KSh 3,000",
    image: "/images/time-dater-stamp.jpg",
    excerpt:
      "A versatile self-inking stamp that marks both date and time on documents — useful in offices, clinics, and logged environments.",
    description: [
      "The time & dater stamp efficiently marks both the date and time on a document with a single press — useful anywhere a timestamp matters, not just a date.",
      "Common in clinics, legal offices, warehouses, and any setting that needs a verifiable record of exactly when a document was received or processed.",
      "Time and date wheels are independently adjustable by hand.",
    ],
    features: [
      "Independently adjustable date and time bands",
      "Self-inking, no separate pad required",
      "Clear, consistent impression for time-sensitive records",
    ],
    idealFor: ["Clinics and hospitals", "Legal and notary offices", "Warehouses", "Security/log desks"],
    keywords: ["time and date stamp Kenya", "notary stamp Kenya", "time stamp Nairobi"],
    faq: [
      {
        question: "Is the time stamp in 12-hour or 24-hour format?",
        answer: "We can set up either format — let us know your preference when ordering on WhatsApp.",
      },
    ],
  },
  {
    slug: "pocket-rubber-stamp",
    category: "rubber-stamps",
    name: "Pocket Rubber Stamp",
    shortName: "Pocket Stamp",
    price: 1300,
    priceLabel: "KSh 1,300",
    image: "/images/pocket-rubber-stamp.jpg",
    excerpt:
      "A compact, self-inking stamp designed for on-the-go use — small enough for a bag, pocket, or briefcase.",
    description: [
      "The pocket rubber stamp is a compact, self-inking stamp designed for professionals who are constantly moving between sites, meetings, or client visits.",
      "Despite its small size, it produces a sharp, clean impression and holds enough custom text for most everyday stamping needs.",
      "Popular with sales reps, consultants, and field officers who need a stamp on hand without carrying a full desktop unit.",
    ],
    features: [
      "Compact, lightweight body",
      "Self-inking — no ink pad to carry separately",
      "Fits in a pocket, bag, or glove compartment",
      "Custom text up to 4 lines",
    ],
    idealFor: ["Sales reps and field officers", "Consultants", "Freelancers", "Anyone who travels for work"],
    keywords: ["pocket stamp Kenya", "pocket rubber stamp Nairobi", "advocate stamp Kenya", "portable rubber stamp Kenya"],
    faq: [
      {
        question: "How small is the pocket stamp?",
        answer:
          "It's designed to fit comfortably in a jacket pocket or small bag — compact enough for travel, while still giving a clear, professional impression.",
      },
    ],
  },
  {
    slug: "custom-die-plate-date-stamp",
    category: "rubber-stamps",
    name: "Custom Die Plate Date Stamp",
    shortName: "Die Plate Date Stamp",
    price: 1500,
    priceLabel: "KSh 1,500",
    image: "/images/die-plate-date-stamp.jpg",
    excerpt:
      "A durable, self-inking stamp with a custom die plate for clear, consistent date impressions and flexible design options.",
    description: [
      "The custom die plate date stamp is built for businesses that need both a reliable date function and the flexibility to customise the surrounding layout.",
      "Because the die plate is custom-made, you can combine the date function with your company name, a short message, or a specific layout that standard stamps don't offer.",
      "A solid middle-ground option between a basic dater and a fully custom design stamp.",
    ],
    features: [
      "Fully custom die plate layout",
      "Self-inking date function",
      "Durable construction for daily office use",
    ],
    idealFor: ["Offices needing a custom date layout", "Retailers", "Schools and colleges"],
    keywords: ["custom date stamp Kenya", "logo stamp Nairobi", "custom rubber stamp Kenya"],
    faq: [
      {
        question: "Can I combine my logo with the date stamp?",
        answer:
          "Yes — send us your logo on WhatsApp and we'll lay it out around the date wheel for approval before production.",
      },
    ],
  },
  {
    slug: "desktop-company-seal",
    category: "company-seals",
    name: "Desktop Company Seal",
    shortName: "Desktop Seal",
    price: 3000,
    priceLabel: "KSh 3,000",
    image: "/images/desktop-company-seal.jpg",
    excerpt:
      "An embossing seal that sits on your desk, used to authenticate share certificates, contracts, and official company documents.",
    description: [
      "A desktop company seal is a must-have tool for businesses and professionals who need to authenticate documents quickly and accurately.",
      "It sits conveniently on your desk and produces a raised, embossed impression of your company's registered name and details — the traditional mark of authenticity required for share certificates, contracts, and statutory filings in Kenya.",
      "We engrave the seal die to match your company's exact registered name and registration details.",
    ],
    features: [
      "Embossed (raised) impression, not ink-based",
      "Engraved with your registered company name and details",
      "Sturdy desktop base for office use",
      "Meets standard requirements for corporate document sealing in Kenya",
    ],
    idealFor: ["Limited companies", "Share certificate authentication", "Law firms and company secretaries"],
    keywords: ["desktop company seal Kenya", "company seal price Kenya", "embossing seal Nairobi", "company seal for share certificates Kenya"],
    faq: [
      {
        question: "What details go on a company seal?",
        answer:
          "Typically your company's full registered name and country of incorporation (Kenya), matching your certificate of incorporation. Send us a copy of your registration documents to confirm the exact wording.",
      },
      {
        question: "Is a desktop or pocket seal better for my business?",
        answer:
          "Desktop seals suit an office where the seal stays in one place; pocket seals suit directors or company secretaries who need to carry it between meetings.",
      },
    ],
  },
  {
    slug: "pocket-company-seal",
    category: "company-seals",
    name: "Pocket Company Seal",
    shortName: "Pocket Seal",
    price: 3000,
    priceLabel: "KSh 3,000",
    image: "/images/pocket-company-seal.jpg",
    excerpt:
      "A compact, portable embossing seal for authenticating documents on the move — ideal for directors and company secretaries.",
    description: [
      "A company seal is a device used to secure and authenticate documents with a professional, official mark. The pocket version is compact and portable, built for anyone who needs to authenticate documents away from the office.",
      "It produces the same raised, embossed impression as a desktop seal, engraved with your company's exact registered details, just in a smaller, travel-friendly housing.",
      "Popular with company directors, secretaries, and consultants who attend signings at different locations.",
    ],
    features: [
      "Compact, travel-friendly housing",
      "Embossed impression matching your company registration",
      "Same engraving quality as the desktop version",
    ],
    idealFor: ["Company directors", "Company secretaries", "Traveling consultants and lawyers"],
    keywords: ["pocket company seal Kenya", "portable company seal Nairobi", "company seal price Kenya"],
    faq: [
      {
        question: "Can I get matching desktop and pocket seals?",
        answer:
          "Yes, many companies order both — one for the office and one for the director or secretary to carry. We'll engrave both with identical details.",
      },
    ],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: ProductCategory): Product[] {
  return products.filter((p) => p.category === category);
}

export function getCategoryBySlug(slug: string) {
  return categories.find((c) => c.slug === slug);
}
