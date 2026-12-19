import { companyContact } from "@/data/company-contact";

export const marketRegions = [
  { id: "africa", label: { en: "Africa", ar: "أفريقيا" }, bounds: [-27, -39, 59, 42] },
  { id: "asia", label: { en: "Asia / Middle East", ar: "آسيا / الشرق الأوسط" }, bounds: [23, -4, 140, 55] },
  { id: "europe", label: { en: "Europe", ar: "أوروبا" }, bounds: [-15, 35, 42, 66] },
  { id: "americas", label: { en: "Americas", ar: "الأمريكيتان" }, bounds: [-170, 15, -50, 75] },
] as const;

type Region = (typeof marketRegions)[number]["id"];
type Localized = { en: string; ar: string };
type Coordinates = readonly [longitude: number, latitude: number];
type MarketPoint = {
  id: string;
  region: Region;
  name: Localized;
  coordinates: Coordinates;
  city?: Localized;
  note?: Localized;
};

// Approximate in-country anchors, or city coordinates where a city was supplied.
const countryMarkets: readonly MarketPoint[] = [
  { id: "ago", region: "africa", name: { en: "Angola", ar: "أنغولا" }, coordinates: [17.87, -12.3] },
  { id: "bwa", region: "africa", name: { en: "Botswana", ar: "بوتسوانا" }, coordinates: [24, -22] },
  { id: "sdn", region: "africa", name: { en: "Sudan", ar: "السودان" }, coordinates: [30, 15] },
  { id: "ssd", region: "africa", name: { en: "South Sudan", ar: "جنوب السودان" }, coordinates: [30, 7] },
  { id: "rwa", region: "africa", name: { en: "Rwanda", ar: "رواندا" }, coordinates: [29.9, -1.94] },
  { id: "uga", region: "africa", name: { en: "Uganda", ar: "أوغندا" }, coordinates: [32.29, 1.37] },
  { id: "caf", region: "africa", name: { en: "Central African Republic", ar: "جمهورية أفريقيا الوسطى" }, coordinates: [20.94, 6.61] },
  { id: "gab", region: "africa", name: { en: "Gabon", ar: "الغابون" }, coordinates: [11.6, -0.8] },
  { id: "dza", region: "africa", name: { en: "Algeria", ar: "الجزائر" }, coordinates: [2.63, 28] },
  { id: "deu", region: "europe", name: { en: "Germany", ar: "ألمانيا" }, coordinates: [10.45, 51.16] },
  { id: "aut", region: "europe", name: { en: "Austria", ar: "النمسا" }, coordinates: [14.55, 47.52] },
  { id: "swe", region: "europe", name: { en: "Sweden", ar: "السويد" }, coordinates: [15.0, 62] },
  { id: "ita", region: "europe", name: { en: "Italy", ar: "إيطاليا" }, coordinates: [12.57, 42.3] },
  { id: "fra", region: "europe", name: { en: "France", ar: "فرنسا" }, coordinates: [2.21, 46.23] },
  { id: "chn", region: "asia", name: { en: "China", ar: "الصين" }, coordinates: [104.19, 35.86] },
  { id: "sgp", region: "asia", name: { en: "Singapore", ar: "سنغافورة" }, coordinates: [103.82, 1.35] },
  { id: "ind", region: "asia", name: { en: "India", ar: "الهند" }, coordinates: [78.96, 22.5] },
  { id: "usa", region: "americas", name: { en: "United States", ar: "الولايات المتحدة الأمريكية" }, coordinates: [-98.58, 39.83] },
  { id: "cod", region: "africa", name: { en: "Democratic Republic of the Congo", ar: "جمهورية الكونغو الديمقراطية" }, city: { en: "Kinshasa", ar: "كينشاسا" }, coordinates: [15.31, -4.32] },
  { id: "egy", region: "africa", name: { en: "Egypt", ar: "مصر" }, coordinates: [29.9, 26.5] },
  { id: "gha", region: "africa", name: { en: "Ghana", ar: "غانا" }, coordinates: [-1.2, 7.8] },
  { id: "gin", region: "africa", name: { en: "Guinea", ar: "غينيا" }, city: { en: "Conakry", ar: "كوناكري" }, coordinates: [-13.58, 9.61] },
  { id: "ken", region: "africa", name: { en: "Kenya", ar: "كينيا" }, coordinates: [37.8, 0.2] },
  { id: "lbr", region: "africa", name: { en: "Liberia", ar: "ليبيريا" }, coordinates: [-9.3, 6.4] },
  { id: "lby", region: "africa", name: { en: "Libya", ar: "ليبيا" }, coordinates: [18.1, 26.8] },
  { id: "mwi", region: "africa", name: { en: "Malawi", ar: "ملاوي" }, coordinates: [33.7, -13.8] },
  { id: "moz", region: "africa", name: { en: "Mozambique", ar: "موزمبيق" }, coordinates: [36.4, -16.2] },
  { id: "nga", region: "africa", name: { en: "Nigeria", ar: "نيجيريا" }, coordinates: [8.1, 9.6] },
  { id: "tza", region: "africa", name: { en: "Tanzania", ar: "تنزانيا" }, coordinates: [34.9, -6.5] },
  { id: "zmb", region: "africa", name: { en: "Zambia", ar: "زامبيا" }, coordinates: [27.9, -14.2] },
  { id: "zwe", region: "africa", name: { en: "Zimbabwe", ar: "زيمبابوي" }, coordinates: [29.2, -19] },
  { id: "bhr", region: "asia", name: { en: "Bahrain", ar: "البحرين" }, coordinates: [50.55, 26.07] },
  { id: "irq", region: "asia", name: { en: "Iraq", ar: "العراق" }, coordinates: [43.4, 33.1] },
  { id: "omn", region: "asia", name: { en: "Oman", ar: "سلطنة عُمان" }, coordinates: [57.1, 20.4] },
  { id: "ksa", region: "asia", name: { en: "Saudi Arabia", ar: "المملكة العربية السعودية" }, coordinates: [45, 23.8] },
  { id: "syr", region: "asia", name: { en: "Syria", ar: "سوريا" }, coordinates: [38.5, 35] },
  { id: "tur", region: "asia", name: { en: "Türkiye", ar: "تركيا" }, coordinates: [32.86, 39.93], note: { en: "Spans Asia and Europe", ar: "تمتدّ بين آسيا وأوروبا" } },
  { id: "uae", region: "asia", name: { en: "United Arab Emirates", ar: "الإمارات العربية المتحدة" }, coordinates: [53.9, 23.5] },
  { id: "rou", region: "europe", name: { en: "Romania", ar: "رومانيا" }, coordinates: [24.97, 45.95] },
  { id: "gbr", region: "europe", name: { en: "United Kingdom", ar: "المملكة المتحدة" }, city: { en: "London", ar: "لندن" }, coordinates: [-0.1276, 51.5072] },
];
const erbil: MarketPoint = {
  id: "erbil", region: "asia", name: { en: "Iraq", ar: "العراق" },
  city: { en: "Erbil", ar: "أربيل" }, coordinates: [44.01, 36.19],
};
const officeLocations = {
  dubai: { name: { en: "United Arab Emirates", ar: "الإمارات العربية المتحدة" }, city: { en: "Dubai", ar: "دبي" }, coordinates: [55.27, 25.20] },
  beirut: { name: { en: "Lebanon", ar: "لبنان" }, city: { en: "Beirut", ar: "بيروت" }, coordinates: [35.50, 33.89] },
} satisfies Record<(typeof companyContact.offices)[number]["id"], Pick<MarketPoint, "name" | "city" | "coordinates">>;

export type AtlasPoint = MarketPoint & { officeQuery?: string };

export const atlasPoints: readonly AtlasPoint[] = [
  ...countryMarkets.flatMap(point => point.id === "irq" ? [point, erbil] : [point]),
  ...companyContact.offices.map(office => ({
    ...officeLocations[office.id], id: office.id, region: "asia" as const, officeQuery: office.mapQuery,
  })),
];
export const countryMarketCount = countryMarkets.length;
