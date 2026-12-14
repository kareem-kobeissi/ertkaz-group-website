"use client";

import { useRef } from "react";
import { MarketsMap } from "@/components/ui/markets-map";

import { Container } from "@/components/layout/container";
import { gsap, prepareSplitLineMasks, SplitText } from "@/lib/animations/gsap";
import { useGsapContext } from "@/lib/animations/use-gsap-context";
import type { Locale } from "@/lib/i18n/config";

export function ProfileMarketsPage({ locale }: { locale: Locale }) {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useGsapContext(
    () => {
      const section = sectionRef.current;
      const title = titleRef.current;
      if (!section || !title) return;
      const matchMedia = gsap.matchMedia();

      matchMedia.add("(prefers-reduced-motion: no-preference)", () => {
        const split = SplitText.create(title, { type: "lines", mask: "lines", linesClass: "markets-profile__line" });
        prepareSplitLineMasks(split.lines);
        const timeline = gsap.timeline({
          scrollTrigger: { trigger: section, start: "top 72%", once: true },
          defaults: { ease: "expo.out" },
        });
        timeline.from(split.lines, { yPercent: 112, duration: 1.25, stagger: 0.09 }, 0.08);

        return () => {
          timeline.kill();
          split.revert();
        };
      });

      return () => matchMedia.revert();
    },
    sectionRef,
    [locale],
  );

  return (
    <section id="markets-overview" ref={sectionRef} className="markets-profile" aria-labelledby="markets-profile-title">
      <Container className="markets-profile__layout">
        <h2 id="markets-profile-title" ref={titleRef} className="markets-profile__title">{locale === "ar" ? "الأسواق والمناطق" : "Markets & regions"}</h2>

        <MarketsMap locale={locale} />
      </Container>
    </section>
  );
}
