import type { Locale } from "@/lib/i18n/config";

type Client = {
  id: string;
  name: string;
  nameAr?: string;
  website?: string;
  logo: string | null;
  source: string;
  width: number;
  height: number;
  displayWidth: number;
  dark?: boolean;
  profile?: boolean;
  photo?: boolean;
};

const linkedClients = [
  ["qalat-baalbak", "Qalat Baalbak Restaurant", "مطعم قلعة بعلبك", "https://qalatbaalbakrestaurant.shop/"],
  ["al-sultan-sweets", "Al Sultan Sweets", "حلويات السلطان", "https://alsultansweets.com/"],
  ["1980-hospitality", "1980 Hospitality Group", "مجموعة 1980 للضيافة", "https://1980hcrm.ae/about-us/"],
  ["1980-mens-spa", "1980 Men’s Spa", "سبا 1980 للرجال", "https://www.google.com/maps/search/?api=1&query=1980+Men%27s+Spa+Al+Mutarid+Al+Ain"],
  ["golden-sheep", "Golden Sheep Restaurant & Grills", "مطعم ومشاوي الخروف الذهبي", "https://www.instagram.com/goldensheepexprss/"],
  ["al-mallah", "Al Mallah", "الملاّح", "https://www.almallahuae.com/our-branches/"],
  ["sweets-palace", "Sweets Palace", "قصر الحلويات", "https://www.instagram.com/sweets_palace_uae/"],
  ["al-diyaafa", "Al Diyaafa Omani Restaurant", "مطعم الضيافة العُمانية", "https://aldiyaafaomanimenuwebsite-2.vercel.app/"],
  ["ashghal", "Public Works Authority (Ashghal)", "هيئة الأشغال العامة (أشغال)", "https://www.ashghal.gov.qa/ar/Pages/default.aspx"],
  ["ges-geotech", "GES Geotech", "GES Geotech", "https://www.gesgeotech.com/"],
  ["ims", "Innovative Manufacturing Source (IMS)", "Innovative Manufacturing Source (IMS)", "https://imsmfg.ca/"],
  ["al-isteqrar", "Al Isteqrar Hypermarket", "سوق الاستقرار هايبرماركت", "https://isteqrar.net/about-us"],
] as const;

// Client relationships supplied by ERTKAZ GROUP. Logos are sourced from official sites;
// an unavailable logo is represented by a plain-text name, never a fabricated mark.
export const clients: readonly Client[] = [
  {
    id: "qig", name: "Qatari Investors Group", nameAr: "مجموعة المستثمرين القطريين",
    website: "https://www.qatariinvestors.com/ar/", logo: "/images/clients/qig.webp",
    source: "https://www.qatariinvestors.com/wp-content/themes/QIG/assets/images/site-logo.png",
    width: 233, height: 195, displayWidth: 118,
  },
  {
    id: "alfahim", name: "ALFAHIM Group", website: "https://alfahim.com/",
    logo: "/images/clients/alfahim.png",
    source: "https://alfahim.com/wp-content/uploads/2023/06/Logo.png",
    width: 168, height: 60, displayWidth: 195, dark: true,
  },
  {
    id: "al-sulaiti", name: "Al Sulaiti Holding", website: "https://alsulaitiholding.com/who-we-are/",
    logo: "/images/clients/al-sulaiti.png",
    source: "https://alsulaitiholding.com/wp-content/uploads/2015/11/Al-Sulaiti-holding-logo150.png",
    width: 150, height: 181, displayWidth: 80,
  },
  {
    id: "fas-agro", name: "Fas Agro", website: "https://www.fasagro.com/",
    logo: "/images/clients/fas-agro.png",
    source: "https://www.fasagro.com/wp-content/uploads/2023/08/logo.png",
    width: 115, height: 74, displayWidth: 115,
  },
  {
    id: "paris-gallery", name: "Paris Gallery", website: "https://www.parisgalleryme.com/en",
    logo: "/images/clients/paris-gallery.webp",
    source: "https://www.parisgalleryme.com/imgs/layout/logo.webp",
    width: 367, height: 76, displayWidth: 240,
  },
  {
    id: "amg-and-partners", name: "AMG & Partners", website: "https://www.amgandpartners.com/",
    logo: "/images/clients/amg-and-partners.png",
    source: "https://www.amgandpartners.com/Images/01%20Header/AMG_Logo_HomePage.png",
    width: 294, height: 94, displayWidth: 190, dark: true,
  },
  {
    id: "trust-vision", name: "Trust Vision Investment", website: "https://trustvision.ae/",
    logo: "/images/clients/trust-vision.webp",
    source: "https://trustvision.ae/wp-content/uploads/2024/07/TVI-PNG-FILE-BLACK-768x390.webp",
    width: 768, height: 390, displayWidth: 175,
  },
  {
    id: "gfh", name: "GFH", website: "https://gfh.com/",
    logo: "/images/clients/gfh.svg",
    source: "https://gfh.com/wp-content/uploads/2026/07/GFH-Logo-Dark.svg",
    width: 411, height: 133, displayWidth: 185,
  },
  {
    id: "karasiplus", name: "Karasiplus", website: "https://x.com/karasiplus",
    logo: null,
    source: "https://x.com/karasiplus",
    width: 0, height: 0, displayWidth: 240, profile: true,
  },
  {
    id: "injaz-development", name: "Injaz Development", website: "https://injazi.com/en",
    logo: "/images/clients/injaz-development.png",
    source: "https://injazi.com/site/img/logo.png",
    width: 800, height: 400, displayWidth: 230,
  },
  {
    id: "saham-foundation", name: "SAHAM Foundation", nameAr: "مؤسسة سهام",
    logo: "/images/clients/saham-foundation.webp", source: "Company profile, page 42",
    width: 520, height: 208, displayWidth: 205,
  },
  {
    id: "interfaith-dialogue-committee", name: "Interfaith Dialogue Committee", nameAr: "هيئة حوار الأديان",
    logo: "/images/clients/interfaith-dialogue-committee.webp", source: "Company profile, page 42",
    width: 260, height: 260, displayWidth: 95,
  },
  {
    id: "ollo-vision", name: "OLLO VISION LTD",
    logo: "/images/client-2.jpg", source: "Image supplied by ERTKAZ GROUP",
    width: 720, height: 361, displayWidth: 320, photo: true,
  },
  ...linkedClients.map(([id, name, nameAr, website]) => ({
    id, name, nameAr, website, source: website, logo: null, width: 0, height: 0, displayWidth: 0,
  })),
];

export const clientsCopy: Record<Locale, {
  title: string;
  description: string;
  visit: string;
  newTab: string;
  headline: [string, string];
  directory: string;
  directoryDescription: string;
  explore: string;
  websiteLabel: string;
  profileLabel: string;
  profileFallback: string;
}> = {
  en: {
    title: "Our Clients",
    description: "A selection of the organizations we work with.",
    visit: "Visit",
    newTab: "opens in a new tab",
    headline: ["Our", "Clients."],
    directory: "Client directory",
    directoryDescription: "",
    explore: "Explore our clients",
    websiteLabel: "Official website",
    profileLabel: "Official profile / X",
    profileFallback: "@karasiplus / X",
  },
  ar: {
    title: "عملاؤنا",
    description: "نخبة من المؤسسات التي نعمل معها.",
    visit: "زيارة",
    newTab: "يفتح في علامة تبويب جديدة",
    headline: ["عملاؤنا", ""],
    directory: "دليل العملاء",
    directoryDescription: "",
    explore: "استكشف عملاءنا",
    websiteLabel: "الموقع الرسمي",
    profileLabel: "الحساب الرسمي / X",
    profileFallback: "@karasiplus / X",
  },
};
