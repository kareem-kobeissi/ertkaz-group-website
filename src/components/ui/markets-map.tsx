"use client";

import { useId, useState } from "react";
import { atlasPoints, marketRegions, type AtlasPoint } from "@/data/market-geography";
import type { Locale } from "@/lib/i18n/config";
import styles from "./markets-map.module.css";

const worldBounds = [-180, -90, 180, 90] as const;
type View = "world" | (typeof marketRegions)[number]["id"];

// The existing Natural Earth basemap is equirectangular, at four units per degree.
const toX = (longitude: number) => (longitude + 180) * 4;
const toY = (latitude: number) => (90 - latitude) * 4;

function locationName(point: AtlasPoint, locale: Locale) {
  return point.city ? `${point.city[locale]}${locale === "ar" ? "، " : ", "}${point.name[locale]}` : point.name[locale];
}

export function MarketsMap({ locale }: { locale: Locale }) {
  const [view, setView] = useState<View>("africa");
  const [selectedId, setSelectedId] = useState<string>();
  const panelId = useId();
  const ar = locale === "ar";
  const region = marketRegions.find(({ id }) => id === view);
  const points = region ? atlasPoints.filter(point => point.region === region.id) : atlasPoints;
  const selected = points.find(point => point.id === selectedId);
  const [west, south, east, north] = region?.bounds ?? worldBounds;
  const width = toX(east) - toX(west);
  const height = toY(south) - toY(north);
  const viewBox = `${toX(west)} ${toY(north)} ${width} ${height}`;
  const regionLabel = region?.label[locale] ?? (ar ? "العالم" : "World");
  const selectPrompt = ar ? "اختر موقعًا على الخريطة أو من القائمة." : "Select a location on the map or in the list.";
  const officeLabel = ar ? "مكتب ارتكاز" : "ERTKAZ office";

  function changeView(next: View) {
    setView(next);
    setSelectedId(undefined);
  }

  return (
    <figure className={styles.atlas} aria-label={ar ? "خريطة الأسواق والمكاتب" : "Map of markets and offices"} data-markets-map>
      <figcaption className={styles.toolbar}>
        <div className={styles.filters} role="group" aria-label={ar ? "عرض الخريطة حسب القارّة" : "Map view by continent"}>
          {marketRegions.map(({ id, label }) => (
            <button key={id} type="button" aria-pressed={view === id} aria-controls={panelId} onClick={() => changeView(id)}>{label[locale]}</button>
          ))}
          <button type="button" aria-pressed={view === "world"} aria-controls={panelId} onClick={() => changeView("world")}>
            {ar ? "العالم" : "World"}
          </button>
        </div>
        <div className={styles.key}>
          <span><i className={styles.marketMark} aria-hidden="true" />{ar ? "سوق أو مدينة" : "Market or city"}</span>
          <span><i className={styles.officeMark} aria-hidden="true" />{ar ? "مكاتب ارتكاز" : "ERTKAZ offices"}</span>
        </div>
      </figcaption>
      <div id={panelId} className={`${styles.view} ${region ? "" : styles.worldView}`}>
        <div className={styles.mapColumn}>
          <div className={styles.map} style={{ aspectRatio: `${width} / ${height}` }} data-map-view={view}>
            <svg viewBox={viewBox} aria-hidden="true" focusable="false">
              <image href="/images/markets-atlas.svg" width="1440" height="720" />
              {!region && points.map(({ id, coordinates: [lon, lat], officeQuery }) => (
                <circle key={id} cx={toX(lon)} cy={toY(lat)} r="4" className={officeQuery ? styles.worldOffice : styles.worldMarket} />
              ))}
            </svg>
            {region && points.map(point => {
              const [lon, lat] = point.coordinates;
              const left = (toX(lon) - toX(west)) / width * 100;
              const top = (toY(lat) - toY(north)) / height * 100;
              const isSelected = selected?.id === point.id;
              return (
                <button key={point.id} type="button" className={styles.pin} style={{ left: `${left}%`, top: `${top}%` }}
                  data-map-pin={point.id} aria-pressed={isSelected} onClick={() => setSelectedId(point.id)}
                  title={locationName(point, locale)} aria-label={`${locationName(point, locale)}${point.officeQuery ? ` — ${officeLabel}` : ""}`}>
                  <i className={point.officeQuery ? styles.officeMark : styles.marketMark} aria-hidden="true" />
                </button>
              );
            })}
          </div>
          <div className={styles.selection}>
            <span role="status">{selected
              ? <strong>{locationName(selected, locale)}{selected.officeQuery ? ` — ${officeLabel}` : ""}</strong>
              : region ? selectPrompt : (ar ? "اختر قارّة لعرض المواقع فيها." : "Choose a continent to explore its locations.")}</span>
            {selected?.officeQuery && <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(selected.officeQuery)}`}>
              {ar ? "عرض عنوان المكتب" : "View office address"}
            </a>}
          </div>
        </div>
        {region && <div className={styles.directory}>
          <h3>{regionLabel}</h3>
          <ul>
            {points.map(point => (
              <li key={point.id}>
                <button type="button" data-map-label={point.id} aria-pressed={selected?.id === point.id} onClick={() => setSelectedId(point.id)}>
                  <i className={point.officeQuery ? styles.officeMark : styles.marketMark} aria-hidden="true" />
                  <span>
                    <strong>{point.city?.[locale] ?? point.name[locale]}</strong>
                    {point.city && <small>{point.name[locale]}{point.officeQuery ? ` · ${officeLabel}` : ""}</small>}
                    {point.note && <small>{point.note[locale]}</small>}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>}
      </div>
    </figure>
  );
}
