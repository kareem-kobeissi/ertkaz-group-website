import { Container } from "@/components/layout/container";
import { SiteFooter } from "@/components/layout/site-footer";
import { CareersForm } from "@/components/sections/careers-form";
import { PhotoHero } from "@/components/sections/photo-hero";
import { siteCopy } from "@/content/site-copy";
import { editorialImages } from "@/data/editorial-visuals";
import type { Locale } from "@/lib/i18n/config";
import styles from "@/components/sections/careers-form.module.css";

export function CareersPage({ locale }: { locale: Locale }) {
  return (
    <main>
      <PhotoHero locale={locale} id="careers-hero" title={siteCopy[locale].navigation.careers}
        image={editorialImages.advisory} target="#job-application" />
      <section id="job-application" className={styles.section}>
        <Container><CareersForm locale={locale} /></Container>
      </section>
      <SiteFooter locale={locale} />
    </main>
  );
}
