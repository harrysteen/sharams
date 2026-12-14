import Image from "next/image";
import Link from "next/link";
import photo from "@/assets/img/envato-labs-image-edit-1-e1752829112223.png";

function Title() {
  return (
    <>
      Let’s Bring Your Concepts Into <br />
      Visual <br />
      Masterpieces
    </>
  );
}

/**
 * The heading is drawn twice: a solid copy behind the photo and an outline copy
 * on top, so the letters look hollow where they cross the cameraman.
 */
export function CtaBanner({ className = "" }: { className?: string }) {
  return (
    <section className={`cta ${className}`}>
      <div className="cta-frame">
      <div className="cta-box">
        <h2 className="cta-title cta-fill">
          <Title />
        </h2>
        <Image
          className="cta-photo"
          src={photo}
          alt="Cinematographer with a cinema camera"
          sizes="(max-width: 767px) 100vw, (max-width: 1024px) 69vw, 742px"
        />
        <h2 className="cta-title cta-stroke" aria-hidden="true">
          <Title />
        </h2>
        <div className="cta-copy">
          <p>
            From concept to creation, we turn imagination into powerful cinematic experiences—crafted to captivate
            audiences, spark emotion and leave a lasting impression.
          </p>
          <Link className="btn btn-white" href="/contact-us">
            Let’s Connect
          </Link>
        </div>
      </div>
      </div>
    </section>
  );
}
