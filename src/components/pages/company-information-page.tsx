import { PhotoHero } from "@/components/sections/photo-hero";
import { EconomicSectors, CompanyProfile } from "@/components/sections/company-expansion";
import { ImageChapter } from "@/components/sections/image-chapter";
import { SiteFooter } from "@/components/layout/site-footer";
import { editorialImages } from "@/data/editorial-visuals";
import type { Locale } from "@/lib/i18n/config";

export function CompanyInformationPage({ locale, page }: { locale: Locale; page: "sectors" | "profile" }) {
  const ar = locale === "ar";
  const sectors = page === "sectors";
  const title = sectors ? (ar ? "القطاعات" : "Sectors") : (ar ? "الملف التعريفي" : "Company Profile");
  return <main>
    <PhotoHero locale={locale} id={`${page}-hero`} title={title}
      image={sectors ? editorialImages.trade : editorialImages.architecture}
      target={sectors ? "#economic-sectors" : "#company-profile"} />
    {sectors ? <EconomicSectors locale={locale} /> : <CompanyProfile locale={locale} />}
    <ImageChapter locale={locale} page={page} />
    <SiteFooter locale={locale} />
  </main>;
}
