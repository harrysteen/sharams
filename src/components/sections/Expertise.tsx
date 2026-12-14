import Link from "next/link";
import type { CSSProperties } from "react";

export type Service = { title: string; indent: number };

/** `indent` reproduces the staggered left offset of each title on the live site. */
export const HOME_SERVICES: Service[] = [
  { title: "FILM PRODUCTION", indent: 350 },
  { title: "SCRIPT WRITING", indent: 170 },
  { title: "FILM EDTING", indent: 450 },
  { title: "Motion Graphics", indent: 250 },
  { title: "Sound Design", indent: 70 },
];

type ExpertiseProps = { services?: Service[]; className?: string; buttonClass?: string };

export function Expertise({ services = HOME_SERVICES, className = "", buttonClass = "btn" }: ExpertiseProps) {
  return (
    <section className={`expertise ${className}`}>
      <div className="container">
        <div className="expertise-head">
          <h2 className="h-80">our core expertise</h2>
          <p>From spark to masterpiece, we master every frame, every detail.</p>
          <div className="expertise-cta">
            <Link className={buttonClass} href="/services">
              EXPLORE ALL SERVICES
            </Link>
          </div>
        </div>

        <div className="services">
          {services.map((s) => (
            <details key={s.title} className="service" style={{ "--indent": `${s.indent}px` } as CSSProperties}>
              <summary>
                <span>{s.title}</span>
              </summary>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
