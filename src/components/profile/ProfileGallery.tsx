"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import g1 from "@/assets/img/profile/Envatolabs-11.jpg";
import g2 from "@/assets/img/profile/envato-labs-image-edit-1-e1752829112223-1.png";
import g3 from "@/assets/img/profile/Photo-5.jpg";
import g4 from "@/assets/img/profile/male-video-editor-working-on-his-personal-computer-HQHD8ZL.jpg";
import g5 from "@/assets/img/cameraman-filming-music-video-CD7JKUM.jpg";
import g6 from "@/assets/img/profile/photographers-setting-cameras-before-shooting-65ME2DS.jpg";

// Same six images on every live profile page; each opens full size in a lightbox.
const IMAGES = [g1, g2, g3, g4, g5, g6];

export function ProfileGallery() {
  const [open, setOpen] = useState<number | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const step = useCallback(
    (d: number) => setOpen((i) => (i === null ? i : (i + d + IMAGES.length) % IMAGES.length)),
    [],
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, close, step]);

  return (
    <>
      <div className="pf-grid">
        {IMAGES.map((img, i) => (
          <a
            key={img.src}
            href={img.src}
            className="pf-grid-item"
            onClick={(e) => {
              e.preventDefault();
              setOpen(i);
            }}
          >
            <Image src={img} alt="" sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 417px" />
          </a>
        ))}
      </div>

      {open !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Image viewer" onClick={close}>
          <Image src={IMAGES[open]} alt="" sizes="90vw" onClick={(e) => e.stopPropagation()} />
          <button className="lightbox-close" type="button" aria-label="Close" onClick={close}>
            ×
          </button>
          <button
            className="lightbox-nav lightbox-prev"
            type="button"
            aria-label="Previous image"
            onClick={(e) => {
              e.stopPropagation();
              step(-1);
            }}
          >
            ‹
          </button>
          <button
            className="lightbox-nav lightbox-next"
            type="button"
            aria-label="Next image"
            onClick={(e) => {
              e.stopPropagation();
              step(1);
            }}
          >
            ›
          </button>
        </div>
      )}
    </>
  );
}
