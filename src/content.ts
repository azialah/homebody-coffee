// Single source of truth for page copy, menu and business facts.
// Only owner-confirmed facts belong here (see docs/safeguards.md).

export type Prop = "bean" | "salt" | "caramel" | "milk";

export type IcedDrink = {
  id: string; // image at /images/<id>.webp
  name: string;
  price: string;
  tint: string; // circle behind the cup
  hero: string; // hero + header background; keep yellow text at 4.5:1 or better
  props: [Prop, Prop, Prop];
};

export type MenuGroup = {
  title: string;
  size?: string;
  items: { name: string; price: string }[];
};

export const business = {
  name: "Homebody Cafe",
  tagline: "Good coffee. Slow days.",
  founded: "2024",
  street: "215 Purok 5 Govic Highway, Brgy. Magsaysay",
  locality: "Castillejos",
  region: "Zambales",
  country: "PH",
  fullAddress:
    "215 Purok 5 Govic Highway, Brgy. Magsaysay, Castillejos, Zambales, Philippines",
  mapUrl: "https://maps.app.goo.gl/fow1j2CJYFEoGMhD9?g_st=ic",
  priceRange: "₱90–₱140",
  story:
    "I came up with the name Homebody because, well, I'm literally a homebody who loves coffee. I wanted a name that feels more personal and represents a little piece of me.",
};

export const iced: IcedDrink[] = [
  {
    id: "americano",
    name: "Americano",
    price: "₱90",
    tint: "#ffb873",
    hero: "#3d2418",
    props: ["bean", "bean", "bean"],
  },
  {
    id: "latte",
    name: "Cafe Latte",
    price: "₱110",
    tint: "#ffe7af",
    hero: "#7a4a2a",
    props: ["bean", "milk", "bean"],
  },
  {
    id: "sea-salt",
    name: "Vietnamese Salt Coffee",
    price: "₱110",
    tint: "#ffe17a",
    hero: "#244ac9",
    props: ["salt", "bean", "salt"],
  },
  {
    id: "caramel",
    name: "Caramel Latte",
    price: "₱120",
    tint: "#ffbf5a",
    hero: "#8f3f12",
    props: ["caramel", "bean", "caramel"],
  },
  {
    id: "salted",
    name: "Salted Caramel",
    price: "₱120",
    tint: "#ffa984",
    hero: "#6e2f1c",
    props: ["caramel", "salt", "salt"],
  },
  {
    id: "spanish",
    name: "Spanish Latte",
    price: "₱120",
    tint: "#ffdaaa",
    hero: "#8a3b4a",
    props: ["milk", "bean", "milk"],
  },
  {
    id: "sea-latte",
    name: "Sea Salt Latte",
    price: "₱130",
    tint: "#c2edf3",
    hero: "#16697a",
    props: ["salt", "milk", "salt"],
  },
];

export const featured = "sea-salt"; // the real photo; shown first

export const menu: MenuGroup[] = [
  {
    title: "Hot Drinks",
    size: "12 oz",
    items: [
      { name: "Cafe Latte", price: "₱120" },
      { name: "Spanish Latte", price: "₱125" },
      { name: "Caramel Latte", price: "₱130" },
      { name: "Salted Caramel", price: "₱130" },
      { name: "Hot Choco", price: "₱130" },
    ],
  },
  {
    title: "Non Coffee",
    items: [
      { name: "Ube Latte", price: "₱110" },
      { name: "Choco Latte", price: "₱120" },
      { name: "Matcha Latte", price: "₱120" },
      { name: "Strawberry Latte", price: "₱120" },
      { name: "Strawberry Matcha", price: "₱140" },
    ],
  },
  {
    title: "Food & Pastries",
    items: [
      { name: "Chocolate Chip Cookie", price: "Ask in store" },
      { name: "Matcha Cookie", price: "Ask in store" },
      { name: "French Fries", price: "₱120" },
      { name: "Burnt Basque Cheesecake", price: "Ask in store" },
      { name: "Korean Garlic Bread", price: "Ask in store" },
    ],
  },
  {
    title: "Add-ons",
    items: [
      { name: "Extra Shot", price: "₱30" },
      { name: "Oat Milk", price: "₱30" },
      { name: "Flavored Syrups", price: "₱20" },
    ],
  },
];

export const ticker = [
  "Good coffee",
  "Slow days",
  "Sea salt",
  "Castillejos",
  "Iced & hot",
  "Since 2024",
];

// Contact channels, confirmed by the developer on 2026-12-17.
export const contact = {
  facebook: "https://www.facebook.com/profile.php?id=61555892837273",
  instagram: "https://www.instagram.com/homebody_cafe2024/",
  instagramHandle: "@homebody_cafe2024",
  whatsapp: "+63 956 362 5814",
  whatsappUrl: "https://wa.me/639563625814",
};

// Website credit (footer).
export const developer = {
  name: "John Neo Lopez",
  role: "AI Native Full Stack Developer",
  based: "Subic Bay, PH",
  availability: "Open for part-time projects, short or long term.",
  email: "johnneomanuel@gmail.com",
  linkedin: "https://www.linkedin.com/in/johnneomlpz/",
  portfolio: "https://johnneo-portfolio.netlify.app/",
  contact: "https://johnneo-portfolio.netlify.app/contact",
};

// /story page: the owner's own words (business.story) plus the chapters around them.
export const storyPage = {
  lead: "Homebody Cafe opened in 2024 on the Govic Highway in Castillejos, Zambales, with one simple idea: coffee that feels like a slow day at home.",
  chapters: [
    {
      title: "A name that feels like home",
      body: "The name came first. It says who we are before you even walk in: a little café for people who love coffee and love staying in, just as much as we do.",
    },
    {
      title: "Made to stay a while",
      body: "Seven iced drinks in a 16 oz cup, from a straight Americano to a Sea Salt Latte. Hot lattes for cooler mornings, ube, matcha and strawberry for the non-coffee crowd, and cookies, cheesecake and garlic bread for the table.",
    },
    {
      title: "Brewed with Filipino warmth",
      body: "Slow sips, warm hellos, and a seat that always feels like home. Come as you are, stay as long as you like, and bring your barkada.",
    },
  ],
};

// Footer warmth lines. Draft copy written for the site, not owner quotes: confirm with the owner before release.
export const warmth = {
  motto: "Brewed with Filipino warmth.",
  statement: "Slow sips, warm hellos, and a seat that always feels like home.",
};

// URL-safe id for a menu group ("Food & Pastries" → "food-pastries"), shared by both pages.
export const slug = (title: string) =>
  title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
