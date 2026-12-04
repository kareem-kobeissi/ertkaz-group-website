import type { Locale } from "@/lib/i18n/config";
import styles from "./markets-map.module.css";

// Positions share the projection of the local Natural Earth basemap:
// x = (longitude + 24) * 5, y = (44 - latitude) * 5. North stays up in RTL.
const callouts = [
  { code: "KSA", x: 345, y: 101, tx: 320, ty: 153 },
  { code: "UAE", x: 390, y: 101, tx: 429, ty: 78 },
  { code: "OMN", x: 405, y: 117, tx: 444, ty: 150 },
];

export function MarketsMap({ locale }: { locale: Locale }) {
  const ar = locale === "ar";
  return (
    <figure className={styles.atlas}>
      <svg viewBox="0 0 500 420" aria-hidden="true" focusable="false" direction="ltr">
        <image href="/images/markets-atlas.svg" width="500" height="420" />
        <g textAnchor="middle" className={styles.regions} direction={ar ? "rtl" : "ltr"}>
          <text x="200" y="212">{ar ? "أفريقيا" : "Africa"}</text>
          <text x="321" y="46">{ar ? "الشرق الأوسط" : "Middle East"}</text>
        </g>
        {callouts.map(({ code, x, y, tx, ty }) => (
          <g key={code} className={styles.callout}>
            <path d={`M${x} ${y} L${tx} ${ty}`} />
            <circle cx={x} cy={y} r="2.7" />
            <rect x={tx - 20} y={ty - 11} width="40" height="22" rx="3" />
            <text x={tx} y={ty} textAnchor="middle" dy=".35em">{code}</text>
          </g>
        ))}
      </svg>
      <figcaption><i aria-hidden="true" />{ar ? "الأسواق الوطنية ضمن منظورنا الإقليمي" : "Country markets in our regional perspective"}</figcaption>
    </figure>
  );
}
