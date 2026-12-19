import { Container } from "@/components/layout/container";
import { EditorialLink } from "@/components/ui/editorial-link";
import { profileContent } from "@/content/profile-content";
import type { Locale } from "@/lib/i18n/config";
import styles from "./company-expansion.module.css";
import darkLinkStyles from "@/components/ui/dark-editorial-link.module.css";

const sectors = [
  ["Industrial", "القطاع الصناعي", "Manufacturing, food processing, production and industrial development.", "المصانع والصناعات الغذائية والتحويلية وخطوط الإنتاج والتطوير الصناعي."],
  ["Trade & international markets", "التجارة والاستيراد والتصدير", "Trade, distribution, representation and market entry.", "التجارة الدولية والاستيراد والتصدير والتوزيع والتمثيل التجاري وفتح الأسواق."],
  ["Healthcare & medical", "الصحة والقطاع الطبي", "Hospitals, clinics, specialist centres and healthcare development.", "المستشفيات والعيادات والمراكز التخصصية والتطوير الصحي."],
  ["Real estate & construction", "العقارات والإنشاءات", "Real estate, construction, engineering and project management.", "العقارات والمقاولات والهندسة وإدارة المشاريع والإنشاءات."],
  ["Hospitality & tourism", "الضيافة والسياحة", "Hotels, restaurants, cafés, resorts and tourism.", "الفنادق والمطاعم والمقاهي والمنتجعات والسياحة."],
  ["Food & agriculture", "الأغذية والزراعة", "Agricultural products, food production and supply chains.", "المنتجات الزراعية والصناعات الغذائية وسلاسل الإمداد."],
  ["Logistics & supply chain", "النقل والخدمات اللوجستية", "Transport, warehousing, purchasing and distribution.", "النقل والتخزين وإدارة المستودعات والمشتريات والتوزيع."],
  ["Finance & investment", "القطاع المالي والاستثماري", "Feasibility studies, opportunity assessment and partnerships.", "دراسات الجدوى وتقييم الفرص وتطوير الشراكات."],
  ["Technology & digital transformation", "التكنولوجيا والتحول الرقمي", "Business systems, automation, artificial intelligence and digital solutions.", "الأنظمة الإدارية والأتمتة والذكاء الاصطناعي والحلول الرقمية."],
  ["Education & development", "التعليم والتدريب والتطوير", "Professional training, leadership development and capacity building.", "التدريب المهني والتطوير القيادي وبناء القدرات."],
] as const;

export function EconomicSectors({ locale }: { locale: Locale }) {
  const ar = locale === "ar";
  return <section className={styles.sectors} id="economic-sectors" aria-labelledby="economic-sectors-title">
      <Container>
        <p className={styles.eyebrow}>{ar ? "مجالات عملنا" : "Our areas of focus"}</p>
        <h2 id="economic-sectors-title">{ar ? "القطاعات الاقتصادية" : "Economic sectors"}</h2>
        <div className={styles.rows}>
          {sectors.map(([en, arabic, descEn, descAr]) => <article className={styles.row} key={en}>
            <h3>{ar ? arabic : en}</h3><p>{ar ? descAr : descEn}</p>
          </article>)}
        </div>
        <div className={styles.additional}>
          <h3>{ar ? "مجالات إضافية" : "Additional fields"}</h3>
          <ul>{profileContent[locale].aboutPage.sectors.map(sector => <li key={sector}>{sector}</li>)}</ul>
        </div>
      </Container>
    </section>;
}

export function CompanyProfile({ locale }: { locale: Locale }) {
  const ar = locale === "ar";
  return <section className={styles.profile} id="company-profile" aria-labelledby="company-profile-title">
      <Container className={styles.profileLayout}>
        <div><p className={styles.eyebrow}>{ar ? "تعرّف إلينا" : "Discover ERTKAZ"}</p>
          <h2 id="company-profile-title">{ar ? "الملف التعريفي" : "Company profile"}</h2></div>
        <div><p>{ar ? "الملف التعريفي الجديد قيد الإعداد وسيكون متاحًا للتنزيل قريبًا." : "Our updated company profile is being prepared and will be available to download soon."}</p>
          <EditorialLink className={darkLinkStyles.link} locale={locale} href={`/${locale}/contact#enquiry-form`} label={ar ? "تواصل معنا للاستفسار" : "Contact us to enquire"} />
        </div>
      </Container>
    </section>;
}
