import { SocialIcons } from "../SocialIcons";

export function ContactDetails() {
  return (
    <section className="contact">
      <div className="container">
        <div className="contact-head">
          <div className="contact-title">
            <h1>Let&apos;s Work Together</h1>
          </div>
          <p>
            Whether you’re ready to start a project or just exploring your options, we’re here to help. Reach out and
            let’s make something amazing together.
          </p>
        </div>

        <div className="contact-info">
          <div className="contact-item">
            <span className="contact-label">Phone Number</span>
            <h4>9959262754</h4>
          </div>
          <div className="contact-item">
            <span className="contact-label">Email Address</span>
            <h4>sharmasthfilms@gmail.com</h4>
          </div>
          <div className="contact-item">
            <span className="contact-label">Studio Location</span>
            <h4>
              shrmasth Films
              <br />
              PENTHOUSE 5th FLOOR
              <br />
              APN PLAZA, 4-11
              <br />
              LALAMMA GARDENS, PUPPALAGUDA ROAD, MANIKONDA,
              <br />
              HYDERABAD 500089
              <br />
              TELANGANA ind
            </h4>
          </div>
          <div className="contact-item">
            <span className="contact-label">Social Media</span>
            <SocialIcons className="social-contact" icons={["instagram", "facebook", "x", "youtube"]} />
          </div>
        </div>
      </div>
    </section>
  );
}
