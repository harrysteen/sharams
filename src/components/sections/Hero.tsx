import { MEDIA_BASE } from "@/lib/site";
import { Icon } from "../Icon";
import { SegmentVideo } from "../SegmentVideo";
import { SocialIcons } from "../SocialIcons";

export function Hero() {
  return (
    <section className="hero">
      <div className="bg-video">
        <SegmentVideo src={`${MEDIA_BASE}/cut-001-1_STVzym7b.mp4`} start={4} end={100} />
      </div>
      <div className="hero-overlay" />

      <div className="hero-inner">
        <div className="hero-top">
          <h1 className="hero-title">
            <span className="accent">Sharmasth</span>, Entertainment Where Imagination Takes the Spotlight.
          </h1>
          <p className="hero-text">
            At Sharmasth Films, we create cinematic journeys that move hearts, spark ideas, and inspire change.
            Enter a world where stories go beyond entertainment – becoming timeless experiences of emotion and
            meaning
          </p>
        </div>

        <div className="hero-divider">
          <span />
        </div>

        <div className="hero-bottom">
          <a className="btn" href="#">
            WHATCH OUR SHOWREEL <Icon name="film" className="btn-ic" />
          </a>
          <SocialIcons className="social-hero" icons={["instagram", "facebook", "x", "youtube"]} />
        </div>
      </div>
    </section>
  );
}
