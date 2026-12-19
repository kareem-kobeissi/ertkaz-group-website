import { Container } from "@/components/layout/container";
import { SiteFooter } from "@/components/layout/site-footer";
import { PhotoHero } from "@/components/sections/photo-hero";
import { ImageChapter } from "@/components/sections/image-chapter";
import { EditorialLink } from "@/components/ui/editorial-link";
import { editorialImages } from "@/data/editorial-visuals";
import type { Locale } from "@/lib/i18n/config";
import styles from "./digital-solutions-page.module.css";
import darkLinkStyles from "@/components/ui/dark-editorial-link.module.css";

const copy = {
  en: {
    title: "Digital solutions", intro: "Technology built around your business.",
    lead: "From a digital presence to connected enterprise systems, explore solutions shaped around your organisation’s requirements.",
    offerings: [
      ["Websites & digital experiences", "Responsive corporate websites, landing pages and digital experiences designed to communicate clearly across devices."],
      ["ERP & enterprise systems", "Enterprise solutions for connecting business processes, information and operational workflows."],
      ["Digital infrastructure", "Infrastructure systems and technology foundations that support connected business operations."],
      ["Artificial intelligence & automation", "Explore opportunities to use AI and automation in everyday business processes."],
    ],
    approach: "From idea to implementation", steps: [["Discover", "Discuss your goals, users and operational requirements."], ["Plan", "Define the scope and priorities for your solution."], ["Build", "Develop a digital solution around the agreed requirements."]],
    contact: "Have a project in mind?", action: "Discuss your project",
  },
  ar: {
    title: "الحلول الرقمية", intro: "تكنولوجيا تنطلق من احتياجات أعمالك.",
    lead: "من الحضور الرقمي إلى الأنظمة المؤسسية المتكاملة، استكشف حلولاً تُصمَّم وفق متطلبات مؤسستك.",
    offerings: [
      ["المواقع والتجارب الرقمية", "مواقع مؤسسية وصفحات هبوط وتجارب رقمية متجاوبة تساعد على التواصل بوضوح عبر مختلف الأجهزة."],
      ["أنظمة تخطيط الموارد والأنظمة المؤسسية", "حلول مؤسسية لربط العمليات والمعلومات وسير العمل."],
      ["البنية التحتية الرقمية", "أنظمة وأسس تقنية تدعم عمليات الأعمال المترابطة."],
      ["الذكاء الاصطناعي والأتمتة", "استكشاف فرص استخدام الذكاء الاصطناعي والأتمتة في عمليات الأعمال اليومية."],
    ],
    approach: "من الفكرة إلى التنفيذ", steps: [["نفهم", "نناقش أهدافك ومستخدميك ومتطلبات أعمالك."], ["نخطط", "نحدد نطاق الحل وأولوياته."], ["نبني", "نطور الحل الرقمي وفق المتطلبات المتفق عليها."]],
    contact: "لديك مشروع في ذهنك؟", action: "ناقش مشروعك معنا",
  },
} as const;

export function DigitalSolutionsPage({ locale }: { locale: Locale }) {
  const t = copy[locale];
  return <main>
    <PhotoHero locale={locale} id="digital-hero" title={t.title} image={editorialImages.technology} target="#digital-overview" />
    <section id="digital-overview" className={styles.intro}><Container className={styles.introLayout}>
      <h2>{t.intro}</h2><p>{t.lead}</p>
    </Container></section>
    <section className={styles.offerings} aria-label={t.title}><Container>
      {t.offerings.map(([title, description]) => <article className={styles.row} key={title}><h2>{title}</h2><p>{description}</p></article>)}
    </Container></section>
    <section className={styles.approach}><Container><h2>{t.approach}</h2><div className={styles.steps}>
      {t.steps.map(([title, description]) => <article key={title}><h3>{title}</h3><p>{description}</p></article>)}
    </div></Container></section>
    <section className={styles.contact}><Container><h2>{t.contact}</h2>
      <EditorialLink className={darkLinkStyles.link} locale={locale} href={`/${locale}/contact#enquiry-form`} label={t.action} />
    </Container></section>
    <ImageChapter locale={locale} page="digital" />
    <SiteFooter locale={locale} />
  </main>;
}
