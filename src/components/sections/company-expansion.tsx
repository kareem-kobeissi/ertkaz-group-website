import { Container } from "@/components/layout/container";
import { profileContent } from "@/content/profile-content";
import { ArrowDownToLine, ArrowUpRight, FileText } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import styles from "./company-expansion.module.css";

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
  const profilePdf = "/documents/Ertkaz_Group_Profile_2026.pdf";
  return <section className={styles.profile} id="company-profile" aria-labelledby="company-profile-title">
      <Container className={styles.profileLayout}>
        <div><p className={styles.eyebrow}>{ar ? "تعرّف إلينا" : "Discover ERTKAZ"}</p>
          <h2 id="company-profile-title">{ar ? "الملف التعريفي" : "Company profile"}</h2></div>
        <div className={styles.profileDocument}>
          <div className={styles.documentMeta}><FileText size={24} aria-hidden="true" /><span>PDF · 2026</span></div>
          <h3>{ar ? "الملف التعريفي لمجموعة ارتكاز" : "ERTKAZ GROUP company profile"}</h3>
          <p>{ar ? "تعرّف إلى مجموعة ارتكاز، خدماتنا والقطاعات والأسواق التي نعمل فيها." : "Discover ERTKAZ GROUP, our services, sectors and markets."}</p>
          <div className={styles.documentActions}>
            <a className={styles.primaryAction} href={profilePdf} target="_blank" rel="noopener noreferrer">
              <span>{ar ? "عرض الملف" : "View profile"}</span><ArrowUpRight size={18} aria-hidden="true" />
            </a>
            <a className={styles.secondaryAction} href={profilePdf} download="Ertkaz_Group_Profile_2026.pdf">
              <span>{ar ? "تنزيل الملف" : "Download PDF"}</span><ArrowDownToLine size={18} aria-hidden="true" />
            </a>
          </div>
        </div>
      </Container>
    </section>;
}
