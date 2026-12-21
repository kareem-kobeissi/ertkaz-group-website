import { Newspaper } from "lucide-react";
import { SiteFooter } from "@/components/layout/site-footer";
import { Container } from "@/components/layout/container";
import { PhotoHero } from "@/components/sections/photo-hero";
import { MediaGallery } from "@/components/sections/media-gallery";
import { siteCopy } from "@/content/site-copy";
import { mediaAlbumPath } from "@/data/media-album";
import type { Locale } from "@/lib/i18n/config";
import styles from "./news-media-page.module.css";

export function NewsMediaPage({ locale }: { locale: Locale }) {
  const ar = locale === "ar";
  return (
    <main>
      <PhotoHero locale={locale} id="media-hero" title={siteCopy[locale].navigation.media}
        image={{ src: `${mediaAlbumPath}/site-visits-09.webp`, position: "50% 47%" }} target="#photo-album" />
      <Container className={styles.index}>
        <nav aria-label={ar ? "محتويات صفحة الأخبار والإعلام" : "News and media contents"}>
          <a href="#photo-album" data-scroll-section="photo-album">{ar ? "ألبوم الصور" : "Photo Album"}</a>
          <a href="#newspapers" data-scroll-section="newspapers">{ar ? "الجرائد" : "Newspapers"}</a>
        </nav>
      </Container>
      <MediaGallery locale={locale} />
      <section className={styles.press} id="newspapers" aria-labelledby="newspapers-title">
        <Container className={styles.pressLayout}>
          <div>
            <p className={styles.kicker}>{ar ? "التغطية الصحفية" : "Press coverage"}</p>
            <h2 id="newspapers-title">{ar ? "الجرائد" : "Newspapers"}</h2>
          </div>
          <div className={styles.pressNote}>
            <Newspaper size={27} aria-hidden="true" />
            <p>{ar ? "تُضاف المواد الصحفية هنا عند توفرها." : "Newspaper coverage will be added here when available."}</p>
          </div>
        </Container>
      </section>
      <SiteFooter locale={locale} />
    </main>
  );
}
