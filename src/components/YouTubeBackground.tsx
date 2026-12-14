"use client";

import { useEffect, useRef, useState } from "react";

/** Muted, chrome-less YouTube video used as a background. Loads when near the viewport. */
export function YouTubeBackground({ id, start = 0, end }: { id: string; start?: number; end?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { rootMargin: "400px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const params = new URLSearchParams({
    autoplay: "1", mute: "1", controls: "0", loop: "1", playlist: id,
    start: String(start), ...(end ? { end: String(end) } : {}),
    playsinline: "1", rel: "0", modestbranding: "1", disablekb: "1", iv_load_policy: "3",
  });

  return (
    <div ref={ref} style={{ position: "absolute", inset: 0 }}>
      {visible && (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?${params}`}
          title="Background video"
          allow="autoplay; encrypted-media"
          referrerPolicy="strict-origin-when-cross-origin"
          tabIndex={-1}
          aria-hidden="true"
        />
      )}
    </div>
  );
}
