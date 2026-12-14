"use client";

import { ArrowUp } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import styles from "./floating-back-to-top.module.css";

export function FloatingBackToTop({ label }: { label: string }) {
  const linkRef = useRef<HTMLAnchorElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const link = linkRef.current;
    if (!link) return;
    const footerBottom = document.querySelector(".footer-bottom");
    let frame = 0;
    let lastClearance = -1;

    const updatePosition = () => {
      frame = 0;
      const visible = window.scrollY > Math.min(560, window.innerHeight * 0.75);

      // Keep the floating control above the legal row when the footer is in view.
      const clearance = visible && footerBottom
        ? Math.max(0, Math.ceil(window.innerHeight - footerBottom.getBoundingClientRect().top + 8))
        : 0;
      link.toggleAttribute("data-visible", visible);
      if (clearance !== lastClearance) {
        link.style.setProperty("--footer-clearance", `${clearance}px`);
        lastClearance = clearance;
      }
    };
    const scheduleUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(updatePosition);
    };

    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [pathname]);

  return (
    <a ref={linkRef} className={styles.button} href="#top" aria-label={label} data-scroll-top data-cursor="link">
      <ArrowUp size={19} aria-hidden="true" />
    </a>
  );
}
