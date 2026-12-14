"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import avatar from "@/assets/img/team/Screenshot-2025-10-12-020417.png";
import pin from "@/assets/img/team/Container-1.png";
import trophy from "@/assets/img/team/Symbol.png";
import film from "@/assets/img/team/Symbol-1.png";
import { TALENTS, type Talent } from "@/lib/talents";

/** Live cards link to https://sharmasthfilms.in/<slug>/ — those pages now live at /<slug>. */
function profileHref(url: string) {
  return url.replace(/^https?:\/\/sharmasthfilms\.in/, "").replace(/\/$/, "") || "/";
}

function cardText(t: Talent) {
  return [t.name, t.age, t.location, ...t.skills, t.awards, t.films, "View Profile"].join(" ").toLowerCase();
}

export function TalentDirectory({ fontClass }: { fontClass: string }) {
  const [query, setQuery] = useState("");
  // The 404 page's search box sends people here as /team?q=...
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("q");
    if (q) setQuery(q);
  }, []);
  const q = query.toLowerCase().trim();
  const shown = q ? TALENTS.filter((t) => cardText(t).includes(q)) : TALENTS;

  return (
    <section className={`talent ${fontClass}`}>
      <div className="talent-inner">
        <div className="talent-head">
          <h2 className="talent-title">Talent Directory</h2>
          <p className="talent-sub">Discover exceptional talent from our extensive network of professionals</p>
          <div className="talent-search">
            <div className="talent-search-field">
              <input
                type="text"
                placeholder="What on your mind"
                aria-label="Search talent"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <svg viewBox="0 0 24 24" width="18" height="18" fill="gray" aria-hidden="true">
                <path d="M10 2a8 8 0 015.292 13.708l4 4a1 1 0 01-1.414 1.414l-4-4A8 8 0 1110 2zm0 2a6 6 0 100 12 6 6 0 000-12z" />
              </svg>
            </div>
          </div>
        </div>

        <div className="talent-grid">
          {shown.map((t, i) => (
            <article className="talent-card" key={`${t.profile}-${i}`}>
              <Image className="talent-avatar" src={avatar} alt="" sizes="329px" />
              <h3 className="talent-name">{t.name}</h3>
              <div className="talent-row">
                <span>{t.age}</span>
                <span className="talent-ico">
                  <Image src={pin} alt="" />
                  {t.location}
                </span>
              </div>
              <div className="talent-tags">
                {t.skills.map((s, j) => (
                  <span key={j}>{s}</span>
                ))}
              </div>
              <div className="talent-row">
                <span className="talent-ico">
                  <Image src={trophy} alt="" />
                  {t.awards}
                </span>
                <span className="talent-ico">
                  <Image src={film} alt="" />
                  {t.films}
                </span>
              </div>
              <Link className="talent-btn" href={profileHref(t.profile)}>
                View Profile
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
