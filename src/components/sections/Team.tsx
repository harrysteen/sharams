import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import parveen from "@/assets/img/WhatsApp-Image-2025-09-26-at-15.11.46_be35dff6.jpg";
import manoj from "@/assets/img/WhatsApp-Image-2025-09-26-at-15.11.46_da092228.jpg";
import sharmasth from "@/assets/img/WhatsApp-Image-2025-09-26-at-12.40.23_b9bf3938.jpg";
import altaf from "@/assets/img/WhatsApp-Image-2025-09-26-at-16.43.21_71064b2b.jpg";
import { SocialIcons } from "../SocialIcons";

type Member = { name: string; role: string; photo: StaticImageData; focusTop?: boolean; darkIcons?: boolean };

const MEMBERS: Member[] = [
  { name: "Bathula parveen", role: "Managing Director", photo: parveen, focusTop: true },
  { name: "manoj Arrola", role: "Managing Director", photo: manoj },
  { name: "Sharmasth", role: "Managing Director", photo: sharmasth, darkIcons: true },
  { name: "Altaf hassan", role: "CEO", photo: altaf, focusTop: true, darkIcons: true },
];

type TeamProps = {
  className?: string;
  heading?: string;
  text?: string;
  buttonLabel?: string;
  buttonClass?: string;
  /** Override the photo crop per member name (the About page crops differently). */
  focusTop?: string[];
};

export function Team({
  className = "",
  heading = "The Visionaries Behind the Camera",
  text = "Meet the Visionaries Behind the Lens",
  buttonLabel = "Discover the Team",
  buttonClass = "btn",
  focusTop,
}: TeamProps) {
  const members = focusTop ? MEMBERS.map((m) => ({ ...m, focusTop: focusTop.includes(m.name) })) : MEMBERS;
  return (
    <section className={`team ${className}`}>
      <div className="container team-grid">
        <div className="team-intro">
          <div className="team-sticky">
            <h2>{heading}</h2>
            <p>{text}</p>
            <Link className={buttonClass} href="/team">
              {buttonLabel}
            </Link>
          </div>
        </div>

        <div className="team-members">
          {members.map((m) => (
            <article key={m.name} className="member">
              <Image
                src={m.photo}
                alt={m.name}
                sizes="(max-width: 767px) 100vw, (max-width: 1024px) 50vw, 401px"
                style={m.focusTop ? { objectPosition: "50% 0" } : undefined}
              />
              <div className="member-meta">
                <div>
                  <h4>{m.name}</h4>
                  <span>{m.role}</span>
                </div>
                <SocialIcons
                  className={`social-team${m.darkIcons ? " dark" : ""}`}
                  icons={["instagram", "facebook"]}
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
