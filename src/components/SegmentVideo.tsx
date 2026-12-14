"use client";

import { useEffect, useRef } from "react";

/** Muted autoplay background video that loops between `start` and `end` seconds. */
export function SegmentVideo({ src, start = 0, end }: { src: string; start?: number; end?: number }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true; // React doesn't reliably set the muted attribute; autoplay needs it
    const toStart = () => {
      if (v.currentTime < start) v.currentTime = start;
    };
    const onTime = () => {
      if (end && end > start && v.currentTime >= end) v.currentTime = start;
    };
    const onEnded = () => {
      v.currentTime = start;
      v.play().catch(() => {});
    };
    v.addEventListener("loadedmetadata", toStart);
    v.addEventListener("timeupdate", onTime);
    v.addEventListener("ended", onEnded);
    v.play().catch(() => {});
    return () => {
      v.removeEventListener("loadedmetadata", toStart);
      v.removeEventListener("timeupdate", onTime);
      v.removeEventListener("ended", onEnded);
    };
  }, [start, end]);

  return <video ref={ref} src={`${src}#t=${start}`} autoPlay muted playsInline loop preload="metadata" />;
}
