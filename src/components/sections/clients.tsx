"use client";

import { ArrowDown, ArrowUpLeft, ArrowUpRight, MapPin } from "lucide-react";
import Image from "next/image";
import { useRef, type CSSProperties } from "react";

import { Container } from "@/components/layout/container";
import { EditorialLink } from "@/components/ui/editorial-link";
import { clients, clientsCopy } from "@/data/clients";
import { clientDirectory, clientSectors, type ClientSector } from "@/data/client-directory";
import { gsap, prepareSplitLineMasks, SplitText } from "@/lib/animations/gsap";
import { useGsapContext } from "@/lib/animations/use-gsap-context";
import type { Locale } from "@/lib/i18n/config";

import styles from "./clients.module.css";

const groups = (Object.keys(clientSectors) as ClientSector[]).map(sector => ({
  sector,
  entries: clients.filter(client => (clientDirectory[client.id]?.sector ?? "other") === sector),
})).filter(group => group.entries.length > 0);

export function Clients({ locale }: { locale: Locale }) {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const copy = clientsCopy[locale];
  const Arrow = locale === "ar" ? ArrowUpLeft : ArrowUpRight;

  useGsapContext((context) => {
    const section = sectionRef.current;
    const title = titleRef.current;
    if (!section || !title) return;
    let disposed = false;
    let media: ReturnType<typeof gsap.matchMedia> | undefined;

    const setup = () => {
      if (disposed) return;
      context.add(() => {
        media = gsap.matchMedia();
        media.add("(prefers-reduced-motion: no-preference)", () => {
          const split = SplitText.create(title, { type: "lines", mask: "lines" });
          prepareSplitLineMasks(split.lines);
          const timeline = gsap.timeline({
            scrollTrigger: { trigger: section, start: "top 78%", once: true },
            defaults: { ease: "expo.out" },
          });
          timeline.from(split.lines, { yPercent: 105, duration: 1, stagger: 0.08 });
          return () => { timeline.kill(); split.revert(); };
        });
      });
    };

    if (document.fonts.status === "loaded") setup();
    else void document.fonts.ready.then(setup);
    return () => { disposed = true; media?.revert(); };
  }, sectionRef, [locale]);

  return (
    <section id="client-directory" ref={sectionRef} className={styles.section} aria-labelledby="clients-title">
      <Container>
        <div className={styles.heading}>
          <h2 id="clients-title" ref={titleRef} className={styles.title}>{copy.directory}</h2>
        </div>
        <nav aria-label={locale === "ar" ? "انتقل إلى قطاع" : "Jump to a sector"} className={styles.index}>
          {groups.map(({ sector }) => (
            <a href={`#clients-${sector}`} key={sector}>
              {clientSectors[sector][locale]} <ArrowDown size={15} aria-hidden="true" />
            </a>
          ))}
        </nav>
        <div className={styles.groups}>
          {groups.map(({ sector, entries }) => (
            <section id={`clients-${sector}`} aria-labelledby={`clients-${sector}-title`} key={sector} className={styles.group}>
              <h3 id={`clients-${sector}-title`} className={styles.sectorTitle}>{clientSectors[sector][locale]}</h3>
              <ul className={styles.list}>
                {entries.map(client => {
                  const name = locale === "ar" && client.nameAr ? client.nameAr : client.name;
                  const details = clientDirectory[client.id];
                  const location = details?.location?.[locale];
                  return (
                    <li className={styles.entry} key={client.id} data-client={client.id}>
                      {client.logo && (
                        <div className={`${styles.visual}${client.dark ? ` ${styles.dark}` : ""}`}
                          style={{ "--client-logo-width": `${Math.min(client.displayWidth, client.width)}px` } as CSSProperties}>
                          <Image src={client.logo} alt="" width={client.width} height={client.height} className={client.photo ? styles.photo : styles.logo} unoptimized />
                        </div>
                      )}
                      <div className={styles.details}>
                        <h4><bdi>{name}</bdi></h4>
                        {details && <p className={styles.activity}>{details.activity[locale]}</p>}
                        {client.profile && <p className={styles.activity} dir="ltr">{copy.profileFallback}</p>}
                        <div className={styles.meta}>
                          <p className={styles.location}><MapPin size={16} aria-hidden="true" />{location ?? (locale === "ar" ? "الموقع غير مؤكّد" : "Location not confirmed")}</p>
                          {client.website && (
                            <a className={styles.visit} href={client.website} target="_blank" rel="noopener noreferrer" data-cursor="link"
                              aria-label={`${copy.visit} ${name} (${copy.newTab})`}>
                              {copy.visit}<Arrow size={16} aria-hidden="true" />
                            </a>
                          )}
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>
        <div className={styles.mapLink}>
          <EditorialLink locale={locale} href={`/${locale}/markets/#markets-overview`} label={locale === "ar" ? "استكشف خريطة الأسواق" : "Explore the markets map"} />
        </div>
      </Container>
    </section>
  );
}
