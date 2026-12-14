import Image from "next/image";
import Link from "next/link";
import logo from "@/assets/img/Sharmasth-Film_modifide_01-scaled.png";
import { NAV_LINKS } from "@/lib/site";
import { SocialIcons } from "./SocialIcons";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div className="footer-brand">
          <Image src={logo} alt="Sharmasth Films" sizes="125px" />
          <h2>
            Movie Production. Digital Marketing.
            <br />
            We handle the strategy and implementation to make your brand shine.
          </h2>
        </div>
        <div className="footer-col">
          <h4>quick links</h4>
          <ul>
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="footer-col footer-contact">
          <h4>Contact Info</h4>
          <address>
            SHARMASTH FILMS
            <br />
            Penthouse, 5th Floor
            <br />
            APN Plaza, 4-11
            <br />
            Lalamma Gardens Manikonda
            <br />
            Hyderbad&nbsp; 500089
            <br />
            Telengana IND
          </address>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2026 Younic. All Rights Reserved.</p>
        <SocialIcons className="social-footer" icons={["facebook-f", "twitter", "instagram"]} />
      </div>
    </footer>
  );
}
