"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight, Maximize2, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/layout/container";
import { mediaAlbumPath, mediaCount, mediaGroups, selectedCaptions } from "@/data/media-album";
import type { Locale } from "@/lib/i18n/config";
import styles from "./media-gallery.module.css";

function PhotoFrame({ preview, full, label, active }: { preview: string; full: string; label: string; active: boolean }) {
  const [fullReady, setFullReady] = useState(false);
  const priority = active ? "high" : "low";

  return (
    <div className={styles.frame} data-media-frame data-active={active || undefined}
      aria-hidden={!active} role="img" aria-label={label}>
      <Image src={preview} alt="" fill unoptimized sizes="(max-width: 700px) 94vw, 85vw"
        loading="eager" fetchPriority={priority} data-media-preview />
      <Image src={full} alt="" fill unoptimized sizes="(max-width: 700px) 94vw, 85vw"
        loading="eager" fetchPriority={active ? "auto" : "low"} data-media-full data-ready={fullReady || undefined}
        onLoad={() => setFullReady(true)} />
    </div>
  );
}

export function MediaGallery({ locale }: { locale: Locale }) {
  const ar = locale === "ar";
  const [groupIndex, setGroupIndex] = useState(0);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const numbers = new Intl.NumberFormat(ar ? "ar-u-nu-arab" : "en");
  const group = mediaGroups[groupIndex];
  const Previous = ar ? ArrowRight : ArrowLeft;
  const Next = ar ? ArrowLeft : ArrowRight;
  const photoName = (index: number) => {
    const number = numbers.format(index + 1);
    if (group.id === "selected") return selectedCaptions[index][locale];
    return ar ? `${group.name.ar} — الصورة ${number}` : `${group.name.en} — image ${number}`;
  };
  const photoSrc = (index: number, thumbnail = false) =>
    `${mediaAlbumPath}/${group.id}-${String(index + 1).padStart(2, "0")}${thumbnail ? "-thumb" : ""}.webp`;
  // Keep both neighbours mounted so changing slides can reuse their decoded images.
  const nearbyPhotos = activeIndex === null ? [] : Array.from(new Set([
    activeIndex, (activeIndex + 1) % group.size, (activeIndex - 1 + group.size) % group.size,
  ]));

  useEffect(() => {
    const dialog = dialogRef.current;
    return () => {
      if (dialog?.open) window.dispatchEvent(new CustomEvent("ertkaz:overlay", { detail: { open: false } }));
    };
  }, []);

  function openPhoto(index: number) {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    setActiveIndex(index);
    dialog.showModal();
    window.dispatchEvent(new CustomEvent("ertkaz:overlay", { detail: { open: true } }));
  }
  function closePhoto() {
    setActiveIndex(null);
    window.dispatchEvent(new CustomEvent("ertkaz:overlay", { detail: { open: false } }));
  }
  function step(direction: number) {
    setActiveIndex(index => index === null ? null : (index + direction + group.size) % group.size);
  }

  return (
    <section className={styles.album} id="photo-album" aria-labelledby="photo-album-title">
      <Container>
        <div className={styles.heading}>
          <h2 id="photo-album-title">{ar ? "ألبوم الصور" : "Photo Album"}</h2>
          <p>{ar ? `${numbers.format(mediaCount)} صورة ضمن ${numbers.format(mediaGroups.length)} ألبومات` : `${mediaCount} images across ${mediaGroups.length} albums`}</p>
        </div>
        <div className={styles.filters} role="group" aria-label={ar ? "اختر ألبومًا" : "Choose an album"}>
          {mediaGroups.map(({ id, name, size }, i) => (
            <button type="button" key={id} onClick={() => setGroupIndex(i)} aria-pressed={groupIndex === i}
              aria-controls="media-gallery-grid" data-media-group={id}>
              {name[locale]} <span aria-hidden="true">{numbers.format(size)}</span>
            </button>
          ))}
        </div>
        <h3 className={styles.albumTitle}>{group.name[locale]}</h3>
        <ul className={styles.grid} id="media-gallery-grid" aria-label={group.name[locale]}>
          {Array.from({ length: group.size }, (_, i) => (
            <li key={photoSrc(i)}>
              <button type="button" className={styles.tile} data-media-photo
                aria-label={ar ? `تكبير الصورة: ${photoName(i)}` : `Enlarge image: ${photoName(i)}`}
                aria-haspopup="dialog" onClick={() => openPhoto(i)}>
                <Image src={photoSrc(i, true)} alt="" fill unoptimized sizes="(max-width: 600px) 50vw, (max-width: 1000px) 33vw, 25vw" />
                <span className={styles.zoom}><Maximize2 size={16} aria-hidden="true" /></span>
              </button>
            </li>
          ))}
        </ul>
      </Container>

      <dialog ref={dialogRef} className={styles.dialog} aria-label={ar ? "معاينة الصورة" : "Image preview"}
        data-media-dialog onClose={closePhoto}
        onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close(); }}
        onKeyDown={event => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            step((event.key === "ArrowRight") !== ar ? 1 : -1);
          }
        }}>
        <div className={styles.viewer}>
          <button type="button" className={styles.close} onClick={() => dialogRef.current?.close()}
            aria-label={ar ? "إغلاق" : "Close"}><X size={24} aria-hidden="true" /></button>
          {activeIndex !== null && <>
            <figure className={styles.fullPhoto}>
              {nearbyPhotos.map(index => (
                <PhotoFrame key={photoSrc(index)} preview={photoSrc(index, true)} full={photoSrc(index)}
                  label={photoName(index)} active={index === activeIndex} />
              ))}
            </figure>
            <div className={styles.controls}>
              <button type="button" onClick={() => step(-1)} aria-label={ar ? "الصورة السابقة" : "Previous image"}><Previous size={21} aria-hidden="true" /></button>
              <p aria-live="polite">{photoName(activeIndex)} <bdi>{numbers.format(activeIndex + 1)} / {numbers.format(group.size)}</bdi></p>
              <button type="button" onClick={() => step(1)} aria-label={ar ? "الصورة التالية" : "Next image"}><Next size={21} aria-hidden="true" /></button>
            </div>
          </>}
        </div>
      </dialog>
    </section>
  );
}
