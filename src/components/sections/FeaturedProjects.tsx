import type { CSSProperties } from "react";
import { MEDIA_BASE } from "@/lib/site";
import { Icon } from "../Icon";
import { SegmentVideo } from "../SegmentVideo";
import { YouTubeBackground } from "../YouTubeBackground";

type Project = {
  cls: string;
  label: string;
  height: number;
  start: number;
  end: number;
} & ({ file: string } | { youtube: string });

const PROJECTS: Project[] = [
  { cls: "p-music", label: "Music Video", height: 500, file: "Jathara-Song-clip.mp4", start: 1, end: 14 },
  { cls: "p-commercial", label: "Commercial Ad", height: 295, youtube: "LqTk5IbBxgs", start: 1, end: 5 },
  { cls: "p-travel", label: "Travel Documentary", height: 400, file: "Song-Walking-intros.mp4", start: 1, end: 19 },
  { cls: "p-short", label: "Short Film", height: 300, youtube: "DOeuljcKkTI", start: 1, end: 19 },
  { cls: "p-teaser", label: "Product Teaser", height: 500, youtube: "BCKMzk2rRKo", start: 1, end: 19 },
];

export function FeaturedProjects() {
  return (
    <section className="featured">
      <div className="container featured-inner">
        <div className="featured-title-wrap">
          <h2 className="featured-title">Featured Project</h2>
        </div>

        <div className="projects">
          {PROJECTS.map((p) => (
            <div key={p.label} className={`project ${p.cls}`}>
              <div className="project-media" style={{ "--h": `${p.height}px` } as CSSProperties}>
                {"file" in p ? (
                  <SegmentVideo src={`${MEDIA_BASE}/${p.file}`} start={p.start} end={p.end} />
                ) : (
                  <YouTubeBackground id={p.youtube} start={p.start} end={p.end} />
                )}
              </div>
              <a className="project-label" href="#">
                <Icon name="dot" />
                {p.label}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
