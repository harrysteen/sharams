import Link from "next/link";
import type { CSSProperties } from "react";
import type { StaticImageData } from "next/image";

/** Inner-page title banner: grayscale photo blended over the dark background. */
type PageBannerProps = {
  title: string;
  crumb: string;
  image: StaticImageData;
  /** Services shows the breadcrumb in white; About shows it in light grey. */
  whiteCrumb?: boolean;
};

export function PageBanner({ title, crumb, image, whiteCrumb = false }: PageBannerProps) {
  return (
    <section className="page-banner" style={{ "--banner-img": `url(${image.src})` } as CSSProperties}>
      <div className="container">
        <h1>{title}</h1>
        <p className={`breadcrumb${whiteCrumb ? " breadcrumb--white" : ""}`}>
          <Link href="/">Home</Link> / {crumb}
        </p>
      </div>
    </section>
  );
}
