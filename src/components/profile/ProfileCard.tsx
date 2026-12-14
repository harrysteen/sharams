import Image from "next/image";
import type { CardProfile } from "@/data/profiles";
import { Icon } from "@/components/Icon";
import { poppins } from "./fonts";
import avatar from "@/assets/img/team/Screenshot-2025-10-12-020417.png";
import capIcon from "@/assets/img/profile/Symbol-4.png";
import masksIcon from "@/assets/img/profile/Symbol-5.png";
import filmIcon from "@/assets/img/profile/Symbol-6.png";
import usersIcon from "@/assets/img/profile/Container-2.png";
import globeIcon from "@/assets/img/profile/Container-3.png";
import megaIcon from "@/assets/img/profile/Container-4.png";
import tvIcon from "@/assets/img/profile/Container-5.png";
import awardIcon from "@/assets/img/profile/Symbol-7.png";

// Icons sit in the same order on every live card-layout page.
const EDU_ICONS = [capIcon, masksIcon, usersIcon];
const EXP_ICONS = [masksIcon, filmIcon, globeIcon, megaIcon, tvIcon];

export function ProfileCard({ p }: { p: CardProfile }) {
  return (
    <div className={`pfc ${poppins.variable}`}>
      <div className="pfc-wrap">
        <div className="pfc-box pfc-head">
          <div className="pfc-avatar">
            <Image src={avatar} alt="" sizes="123px" />
          </div>
          <div className="pfc-who">
            <h1>{p.name}</h1>
            <p className="pfc-title">{p.title}</p>
            <div className="pfc-pills">
              <span>
                <Icon name="calendar" />
                {p.age}
              </span>
              <span>
                <Icon name="map-marker" />
                {p.location}
              </span>
            </div>
          </div>
        </div>

        <div className="pfc-body">
          <div className="pfc-side">
            <div className="pfc-box pfc-edu">
              <h2 className="pfc-h">
                <Image src={capIcon} alt="" className="pfc-h-ic" />
                Education &amp; Training
              </h2>
              {p.education.map(([label, value], i) => (
                <div className="pfc-item" key={i}>
                  <div className="pfc-item-ic">
                    <Image src={EDU_ICONS[i]} alt="" />
                  </div>
                  <div className="pfc-item-txt">
                    <h3>{label}</h3>
                    <p>{value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pfc-box pfc-exp">
              <h2 className="pfc-h">
                <Image src={capIcon} alt="" className="pfc-h-ic" />
                Experience
              </h2>
              <div className="pfc-stats">
                {p.experience.map(([count, label], i) => (
                  <div className="pfc-stat" key={i}>
                    <Image src={EXP_ICONS[i]} alt="" />
                    <strong>{count}</strong>
                    <span>{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="pfc-side">
            <div className="pfc-box pfc-interests">
              <h2>Personal Interests</h2>
              {p.interests.map((g) => (
                <div className="pfc-group" key={g.label}>
                  <h3>{g.label}</h3>
                  <div className="pfc-tags">
                    {g.items.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="pfc-box pfc-awards">
              <h2 className="pfc-h">
                <Image src={awardIcon} alt="" className="pfc-h-ic pfc-h-ic--award" />
                Awards &amp; Recognition
              </h2>
              {p.awards.map((a, i) => (
                <div className="pfc-item" key={i}>
                  <div className="pfc-item-ic pfc-item-ic--narrow">
                    <Image src={awardIcon} alt="" />
                  </div>
                  <div className="pfc-item-txt">
                    <h3>{a}</h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
