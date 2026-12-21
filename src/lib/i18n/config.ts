export const locales = ["en", "ar"] as const;

export type Locale = (typeof locales)[number];

export const pages = ["home", "about", "sectors", "profile", "clients", "partners", "services", "digital", "markets", "media", "careers", "contact"] as const;

export type SitePage = (typeof pages)[number];

export const navigationPages = pages;

export const localeConfig: Record<Locale, { dir: "ltr" | "rtl"; label: string; alternateLabel: string }> = {
  en: { dir: "ltr", label: "English", alternateLabel: "العربية" },
  ar: { dir: "rtl", label: "العربية", alternateLabel: "EN" },
};

export const pageSegments: Record<SitePage, string> = {
  home: "",
  about: "about",
  sectors: "sectors",
  profile: "profile",
  clients: "clients",
  partners: "partners",
  services: "services",
  digital: "digital",
  markets: "markets",
  media: "media",
  careers: "careers",
  contact: "contact",
};

export function localizedPath(locale: Locale, page: SitePage) {
  const segment = pageSegments[page];
  return segment ? `/${locale}/${segment}` : `/${locale}`;
}

export function alternateLocale(locale: Locale): Locale {
  return locale === "en" ? "ar" : "en";
}

export function equivalentLocalePath(pathname: string, targetLocale: Locale) {
  const withoutLocale = pathname.replace(/^\/(en|ar)(?=\/|$)/, "");
  return `/${targetLocale}${withoutLocale || ""}`;
}
