import type { Locale } from "@/lib/i18n/config";
import styles from "./markets-map.module.css";

// Basemap projection: x = (longitude + 180) * 4, y = (90 - latitude) * 4.
// Both views share the same geography and are never mirrored for RTL.
const gulf = [
  { code: "KSA", x: 900, y: 265, line: "M900 265L877 280H865", left: 21, top: 71, en: "Saudi Arabia", ar: "السعودية" },
  { code: "UAE", x: 936, y: 265, line: "M936 265L949 223H963", left: 76, top: 21, en: "UAE", ar: "الإمارات" },
  { code: "OMN", x: 948, y: 278, line: "M948 278L967 294H978", left: 82, top: 81, en: "Oman", ar: "عُمان" },
] as const;

export function MarketsMap({ locale }: { locale: Locale }) {
  const ar = locale === "ar";
  return (
    <figure className={styles.atlas} aria-label={ar ? "خريطة الأسواق والمناطق" : "Map of markets and regions"} data-markets-map>
      <div className={styles.views}>
        <div className={styles.panel}>
          <p className={styles.panelTitle}>{ar ? "خريطة العالم" : "World view"}</p>
          <div className={styles.world} data-map-view>
            <svg viewBox="0 0 1440 720" aria-hidden="true" focusable="false" direction="ltr">
              <image href="/images/markets-atlas.svg" width="1440" height="720" />
              <path className={styles.line} d="M889 247L1000 209H1086" />
              <circle className={styles.dot} cx="889" cy="247" r="6" />
            </svg>
            <span className={styles.label} data-map-label="AFR" style={{ left: "54%", top: "51%" }} dir={ar ? "rtl" : "ltr"}>{ar ? "أفريقيا" : "Africa"}</span>
            <span className={styles.label} data-map-label="MENA" style={{ left: "82%", top: "29%" }} dir={ar ? "rtl" : "ltr"}>{ar ? "الشرق الأوسط" : "Middle East"}</span>
          </div>
        </div>
        <div className={styles.panel}>
          <p className={styles.panelTitle}>{ar ? "شبه الجزيرة العربية · عرض مقرّب" : "Arabian Peninsula · Detail"}</p>
          <div className={styles.detail} data-map-view>
            <svg viewBox="820 198 200 118" aria-hidden="true" focusable="false" direction="ltr">
              <image href="/images/markets-atlas.svg" width="1440" height="720" />
              {gulf.map(({ code, x, y, line }) => (
                <g key={code}>
                  <path className={styles.line} d={line} />
                  <circle className={styles.dot} cx={x} cy={y} r="1.7" />
                </g>
              ))}
            </svg>
            {gulf.map(spot => (
              <span key={spot.code} className={`${styles.label} ${styles.country}`} data-map-label={spot.code}
                style={{ left: `${spot.left}%`, top: `${spot.top}%` }} dir={ar ? "rtl" : "ltr"}>{spot[locale]}</span>
            ))}
          </div>
        </div>
      </div>
      <figcaption><i aria-hidden="true" />{ar ? "اللون السماوي يميّز الأسواق الوطنية المذكورة" : "Cyan highlights the listed country markets"}</figcaption>
    </figure>
  );
}
