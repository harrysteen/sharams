import Image from "next/image";
import type { RichProfile } from "@/data/profiles";
import { Icon } from "@/components/Icon";
import { ProfileGallery } from "./ProfileGallery";
import { montserrat, nuosu } from "./fonts";
import photo from "@/assets/img/profile/Photo-6.jpg";
import igAvatar from "@/assets/img/profile/envato-labs-image-edit-1-e1752829112223.png";
import ic019 from "@/assets/img/profile/019-cinema.svg";
import ic014 from "@/assets/img/profile/014-cinema.svg";
import ic018 from "@/assets/img/profile/018-cinema.svg";
import ic022 from "@/assets/img/profile/022-cinema.svg";

// Parts of the template that are identical on every live profile page.
const COLUMNS = [
  { title: "Performing Arts Background", labels: ["city:", "Graduation:"] },
  { title: "Stage Acting Experience", labels: ["city:", "Years Active"] },
  { title: "Acting Journey in Telugu Cinema", labels: ["Industry:", "Films:"] },
];
const HIGHLIGHTS = [
  { icon: ic019, title: "Dedication to Craft" },
  { icon: ic014, title: "Strong Stage Presence" },
  { icon: ic018, title: "Versatile Acting Range" },
  { icon: ic022, title: "Emotional Depth" },
];
const SOCIALS = [
  { icon: "facebook", label: "Facebook" },
  { icon: "x", label: "X-twitter" },
  { icon: "youtube", label: "Youtube" },
  { icon: "instagram", label: "Instagram" },
] as const;

export function ProfileRich({ p }: { p: RichProfile }) {
  const [lead, ...paras] = p.paragraphs;
  return (
    <div className={`pf ${nuosu.variable} ${montserrat.variable}`}>
      <h1 className="sr-only">{p.name}</h1>

      <section className="pf-about">
        <div className="pf-wrap">
          <div className="pf-kicker">
            <span aria-hidden="true" />
            <h2>about me</h2>
            <span aria-hidden="true" />
          </div>

          <div className="pf-intro">
            <div className="pf-photo">
              <Image src={photo} alt={p.name} sizes="(max-width: 767px) 114px, 616px" priority />
            </div>
            <div className="pf-story">
              {lead && <p className="pf-lead">{lead}</p>}
              {paras.map((t, i) => (
                <p className="pf-text" key={i}>
                  {t}
                </p>
              ))}
              <hr className="pf-rule" />
              {p.recognitions.map((t, i) => (
                <div className="pf-recog" key={i}>
                  <Icon name="award" />
                  <p className="pf-lead">{t}</p>
                </div>
              ))}
            </div>
          </div>

          <h2 className="pf-name">{p.name}</h2>

          <div className="pf-actions">
            <a className="pf-btn pf-btn--solid" href="#img">
              Video gallery
            </a>
            <a className="pf-btn pf-btn--line" href="#">
              Contact Me
            </a>
            <div className="pf-social">
              {SOCIALS.map((s) => (
                <a href="#" key={s.icon} aria-label={s.label}>
                  <Icon name={s.icon} />
                </a>
              ))}
            </div>
          </div>
          <hr className="pf-rule" />

          <div className="pf-cols">
            {COLUMNS.map((c, i) => {
              const [v1, v2, text] = p.columns[i];
              return (
                <div className="pf-col" key={c.title}>
                  <h3>{c.title}</h3>
                  <p className="pf-row">
                    <span>{c.labels[0]}</span>
                    {v1}
                  </p>
                  <p className="pf-row">
                    <span>{c.labels[1]}</span>
                    {v2}
                  </p>
                  <p className="pf-text">{text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="pf-keys">
        <div className="pf-wrap">
          <div className="pf-keys-head">
            <h2 className="pf-big">Highlighting Key Aspects</h2>
            <div className="pf-ig">
              <div className="pf-ig-pic" style={{ backgroundImage: `url(${igAvatar.src})` }} />
              <div className="pf-ig-copy">
                <h3>Follow my Instagram</h3>
                <p className="pf-text">I share a lot of news, backstage videos, and more at @julie.smith!</p>
              </div>
            </div>
          </div>
          <hr className="pf-rule" />
          <div className="pf-highlights">
            {HIGHLIGHTS.map((h, i) => (
              <div className="pf-hl" key={h.title}>
                <Image src={h.icon} alt="" width={32} height={32} />
                <h3>{h.title}</h3>
                <hr className="pf-rule" />
                <p className="pf-text">{p.highlights[i][0]}</p>
                <p className="pf-text">{p.highlights[i][1]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pf-gallery" id="img">
        <h2 className="pf-big">Capturing Moments, Showcasing Talent</h2>
        <ProfileGallery />
      </section>
    </div>
  );
}
