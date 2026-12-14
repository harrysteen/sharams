import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import icon5 from "@/assets/img/Icon-5-1.png";
import icon6 from "@/assets/img/Icon-6-1.png";
import icon7 from "@/assets/img/Icon-7-1.png";
import icon8 from "@/assets/img/Icon-8.png";
import { Counter } from "../Counter";
import { Icon } from "../Icon";

function WhyCard({ num, icon, title, text }: { num: string; icon: StaticImageData; title: string; text: string }) {
  return (
    <article className="why-card">
      <span className="why-num" aria-hidden="true">
        {num}
      </span>
      <div className="why-icon">
        <Image src={icon} alt="" sizes="60px" />
      </div>
      <div className="why-body">
        <h4>{title}</h4>
        <p>{text}</p>
        <a className="link-btn" href="#">
          EXPLORE MORE <Icon name="chev" />
        </a>
      </div>
    </article>
  );
}

type WhyBrandsProps = {
  className?: string;
  buttonLabel?: string;
  buttonClass?: string;
  counterTitle?: string;
  counterText?: string;
};

export function WhyBrands({
  className = "",
  buttonLabel = "Let's Discover Together",
  buttonClass = "btn",
  counterTitle = "Projects Delivered",
  counterText = "Across cinema, commercials and content.",
}: WhyBrandsProps) {
  return (
    <section className={`why ${className}`}>
      <div className="container why-grid">
        <WhyCard
          num="01"
          icon={icon5}
          title="Cinematic Excellence"
          text="Where storytelling brilliance merges with flawless execution to inspire and captivate."
        />
        <WhyCard
          num="02"
          icon={icon6}
          title="Creative Teamwork"
          text={"A passionate team of directors, editors & cinematographers\u00a0 A passionate league of storytellers, visionaries & creators."}
        />

        <div className="why-intro">
          <h2>Why Brands grow with sharmasth films</h2>
          <p>
            From storyboard to spotlight, we bring visions to life with artistry. Let us turn your story into
            cinematic excellence.
          </p>
          <Link className={buttonClass} href="/contact-us">
            {buttonLabel}
          </Link>
        </div>

        <div className="why-counter">
          <div className="counter-row">
            <Counter to={51} duration={2000} />
            <span className="counter-plus">+</span>
          </div>
          <h3>{counterTitle}</h3>
          <p>{counterText}</p>
        </div>

        <WhyCard
          num="03"
          icon={icon7}
          title="Script-to-Screen Services"
          text="From storyboard to spotlight, we bring imagination to life with seamless production — your complete film partner from start to finish."
        />
        <WhyCard
          num="04"
          icon={icon8}
          title="Your Success, Our Passion"
          text="We craft, innovate, and execute seamlessly to bring your vision to the screen."
        />
      </div>
    </section>
  );
}
