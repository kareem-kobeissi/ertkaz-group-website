import { profileContent } from "@/content/profile-content";
import { companyContact } from "@/data/company-contact";
import type { Locale } from "@/lib/i18n/config";
import styles from "./markets-map.module.css";

// The basemap uses an equirectangular projection (4 SVG units per degree).
// Country points are in-country label anchors; office points identify cities, not buildings.
const detail = { x: 815, y: 195, w: 198, h: 124 };
const detailViewBox = [detail.x, detail.y, detail.w, detail.h].join(" ");
const countries = {
  KSA: { lon: 45, lat: 23.8, label: [19, 53], short: { en: "Saudi Arabia", ar: "السعودية" } },
  UAE: { lon: 53.9, lat: 23.5, label: [44, 81], short: { en: "UAE", ar: "الإمارات" } },
  OMN: { lon: 57.1, lat: 20.4, label: [84, 81], short: { en: "Oman", ar: "عُمان" } },
} as const;
const cities = {
  beirut: { lon: 35.50, lat: 33.89, label: [24, 12], short: { en: "Beirut, Lebanon", ar: "بيروت، لبنان" } },
  dubai: { lon: 55.27, lat: 25.20, label: [78, 28], short: { en: "Dubai, UAE", ar: "دبي، الإمارات" } },
} as const;

function leader(lon: number, lat: number, [left, top]: readonly [number, number]) {
  const x = (lon + 180) * 4, y = (90 - lat) * 4;
  const endX = detail.x + left / 100 * detail.w, endY = detail.y + top / 100 * detail.h;
  return { x, y, path: `M${x} ${y} L${(x + endX) / 2} ${endY} H${endX}` };
}

export function MarketsMap({ locale }: { locale: Locale }) {
  const ar = locale === "ar";
  const directory = profileContent[locale].marketsPage.markets;
  const englishOrArabic = ar ? "rtl" : "ltr";
  const points = [
    ...directory.flatMap(({ code, name }) => {
      if (code !== "KSA" && code !== "UAE" && code !== "OMN") return [];
      return [{ ...countries[code], code, name, href: null }];
    }),
    ...companyContact.offices.map(office => ({
      ...cities[office.id], code: office.marker, name: office.label[locale],
      href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(office.mapQuery)}`,
    })),
  ];
  const regions = directory.filter(({ code }) => code === "AFR" || code === "MENA");

  return (
    <figure className={styles.atlas} aria-label={ar ? "خريطة الأسواق والمكاتب" : "Map of markets and offices"} data-markets-map>
      <figcaption className={styles.key}>
        <span><i className={styles.marketSwatch} aria-hidden="true" />{ar ? "أسواق على مستوى الدولة" : "Country markets"}</span>
        <span><i className={styles.officeSwatch} aria-hidden="true" />{ar ? "مكاتب ارتكاز" : "ERTKAZ offices"}</span>
      </figcaption>
      <div className={styles.views}>
        <div className={styles.panel}>
          <p className={styles.panelTitle}>{ar ? "البلدان ومواقع المكاتب" : "Countries & office locations"}</p>
          <div className={styles.detail} data-map-view>
            <svg viewBox={detailViewBox} aria-hidden="true" focusable="false">
              <image href="/images/markets-atlas.svg" width="1440" height="720" />
              {points.map(({ code, lon, lat, label, href }) => {
                const { x, y, path } = leader(lon, lat, label);
                return <g key={code}>
                  <path className={styles.line} d={path} />
                  {href
                    ? <path className={styles.officePin} d={`M${x} ${y - 2.4}l2.4 2.4 -2.4 2.4 -2.4 -2.4Z`} />
                    : <circle className={styles.marketPin} cx={x} cy={y} r="1.4" />}
                </g>;
              })}
            </svg>
            {points.map(({ code, label: [left, top], short, name, href }) => {
              const style = { left: `${left}%`, top: `${top}%` };
              return href
                ? <a key={code} className={`${styles.label} ${styles.office}`} style={style} dir={englishOrArabic}
                    data-map-label={code} href={href} aria-label={ar ? `${name} — خرائط Google` : `${name} — Google Maps`}>
                    {short[locale]}
                  </a>
                : <span key={code} className={`${styles.label} ${styles.country}`} style={style} dir={englishOrArabic}
                    data-map-label={code} title={name}>{short[locale]}</span>;
            })}
          </div>
        </div>
        <div className={styles.panel}>
          <p className={styles.panelTitle}>{ar ? "المناطق على خريطة العالم" : "Regions on the world map"}</p>
          <div className={styles.world} data-map-view>
            <svg viewBox="0 0 1440 720" aria-hidden="true" focusable="false">
              <image href="/images/markets-atlas.svg" width="1440" height="720" />
              <rect className={styles.extent} x={detail.x} y={detail.y} width={detail.w} height={detail.h} />
              <path className={styles.line} d={`M${detail.x + detail.w} ${detail.y}l46 -42h100`} />
            </svg>
            {regions.map(({ code, name }) => <span key={code} data-map-label={code} dir={englishOrArabic}
              className={styles.label} style={code === "AFR" ? { left: "54%", top: "50%" } : { left: "81%", top: "21%" }}>{name}</span>)}
          </div>
        </div>
      </div>
    </figure>
  );
}
