import type { Locale } from "@/lib/i18n/config";

const localized = (en: string, ar: string): Record<Locale, string> => ({ en, ar });

export const clientSectors = {
  hospitality: localized("Hospitality, food & beverage", "الضيافة والأغذية والمشروبات"),
  wellness: localized("Health & wellness", "الصحة والعناية الشخصية"),
  retail: localized("Retail & consumer goods", "التجزئة والسلع الاستهلاكية"),
  industry: localized("Engineering & manufacturing", "الهندسة والتصنيع"),
  business: localized("Investment & business services", "الاستثمار وخدمات الأعمال"),
  public: localized("Public sector & community", "القطاع العام والمجتمع"),
  other: localized("Other organizations", "جهات أخرى"),
};

export type ClientSector = keyof typeof clientSectors;
type DirectoryDetails = { sector: ClientSector; activity: Record<Locale, string>; location?: Record<Locale, string> };
const sectorDetails = (sector: ClientSector, en: string, ar: string, city?: string, cityAr?: string): DirectoryDetails => ({
  sector, activity: localized(en, ar), location: city && cityAr ? localized(city, cityAr) : undefined,
});

const alAin = ["Al Ain, UAE", "العين، الإمارات"] as const;
const dubai = ["Dubai, UAE", "دبي، الإمارات"] as const;
const qatar = ["Qatar", "قطر"] as const;

// Locations describe the organizations, not ERTKAZ offices or engagements.
// No location is inferred from a brand name, cuisine, or top-level domain.
export const clientDirectory: Readonly<Partial<Record<string, DirectoryDetails>>> = {
  "qalat-baalbak": sectorDetails("hospitality", "Lebanese restaurant serving grills and shawarma.", "مطعم لبناني يقدّم المشاوي والشاورما.", ...dubai),
  "al-sultan-sweets": sectorDetails("hospitality", "Eastern and Turkish confectionery.", "حلويات شرقية وتركية.", "Istanbul, Türkiye", "إسطنبول، تركيا"),
  "1980-hospitality": sectorDetails("hospitality", "Hospitality group operating restaurant and food brands.", "مجموعة ضيافة تدير علامات تجارية للمطاعم والأغذية.", ...alAin),
  "golden-sheep": sectorDetails("hospitality", "Restaurant and grill specializing in Middle Eastern food.", "مطعم ومشاوي يقدّم أطباقاً من المطبخ الشرق أوسطي.", ...alAin),
  "al-mallah": sectorDetails("hospitality", "Lebanese dining, takeaway and catering.", "مطعم لبناني يقدّم الوجبات الجاهزة وخدمات الضيافة للمناسبات.", ...dubai),
  "sweets-palace": sectorDetails("hospitality", "Sweets, desserts and coffee.", "حلويات ومأكولات حلوة وقهوة.", ...alAin),
  "al-diyaafa": sectorDetails("hospitality", "Restaurant serving Omani cuisine.", "مطعم يقدّم المأكولات العُمانية.", "Giza, Egypt", "الجيزة، مصر"),
  "1980-mens-spa": sectorDetails("wellness", "Men’s grooming and spa.", "صالون ومنتجع للعناية بالرجال.", ...alAin),
  "trust-vision": sectorDetails("wellness", "Healthcare investment and a network of medical facilities.", "استثمار في الرعاية الصحية وشبكة مرافق طبية.", "United Arab Emirates", "الإمارات العربية المتحدة"),
  "paris-gallery": sectorDetails("retail", "Luxury fragrances, watches and accessories.", "بيع العطور الفاخرة والساعات والإكسسوارات.", "Saudi Arabia", "السعودية"),
  "al-isteqrar": sectorDetails("retail", "Hypermarkets and supermarkets selling groceries and household goods.", "متاجر هايبرماركت وسوبرماركت للمواد الغذائية والمستلزمات المنزلية.", "Salalah, Oman", "صلالة، عُمان"),
  "ollo-vision": sectorDetails("retail", "Wholesale optical frames and sunglasses.", "بيع إطارات النظارات الطبية والشمسية بالجملة.", "Birmingham, United Kingdom", "برمنغهام، المملكة المتحدة"),
  "ges-geotech": sectorDetails("industry", "Geotechnical, environmental and forensic engineering consulting.", "استشارات هندسية جيوتقنية وبيئية وهندسة جنائية.", "North Vancouver, Canada", "شمال فانكوفر، كندا"),
  "ims": sectorDetails("industry", "Contract electronics manufacturing and assembly.", "تصنيع وتجميع الإلكترونيات بموجب عقود.", "Calgary, Canada", "كالغاري، كندا"),
  "fas-agro": sectorDetails("industry", "Manufacturing of sacks and packaging products.", "تصنيع الأكياس ومنتجات التعبئة والتغليف.", "Kano, Nigeria", "كانو، نيجيريا"),
  "amg-and-partners": sectorDetails("industry", "Quarrying, aggregates and steel construction.", "أعمال المحاجر والركام والإنشاءات الفولاذية.", "Lebanon and Africa", "لبنان وأفريقيا"),
  "qig": sectorDetails("business", "Diversified group active in construction materials, logistics and real estate.", "مجموعة متعددة الأنشطة في مواد البناء والخدمات اللوجستية والعقارات.", ...qatar),
  "alfahim": sectorDetails("business", "Diversified group spanning automotive, real estate and hospitality.", "مجموعة متعددة الأنشطة في السيارات والعقارات والضيافة.", "United Arab Emirates", "الإمارات العربية المتحدة"),
  "al-sulaiti": sectorDetails("business", "Diversified private holding company.", "شركة قابضة خاصة متعددة الأنشطة.", ...qatar),
  "gfh": sectorDetails("business", "Financial and investment group.", "مجموعة مالية واستثمارية.", "Manama, Bahrain", "المنامة، البحرين"),
  "injaz-development": sectorDetails("business", "Consulting and professional development.", "الاستشارات والتطوير المهني.", "Oman", "عُمان"),
  "ashghal": sectorDetails("public", "Public authority responsible for roads, drainage and public buildings.", "هيئة عامة تُعنى بالطرق وشبكات الصرف والمباني العامة.", ...qatar),
  "saham-foundation": sectorDetails("public", "Foundation supporting access to healthcare and education.", "مؤسسة تدعم الوصول إلى الرعاية الصحية والتعليم.", "Morocco", "المغرب"),
  "interfaith-dialogue-committee": sectorDetails("public", "Interfaith dialogue committee.", "هيئة تُعنى بالحوار بين الأديان."),
};
