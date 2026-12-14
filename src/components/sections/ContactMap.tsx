/**
 * On the live site the map widget's address field contains a whole pasted
 * <iframe> snippet, so Google falls back to a world map. This uses the embed
 * URL from that snippet (Shaikpet, Hyderabad) with the same grayscale filter.
 */
const MAP_SRC =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15228.428594434396!2d78.38644089185875!3d17.406644810920223!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb96bcd345982f%3A0x2c7cab0200e37c21!2sShaikpet%2C%20Hyderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1758888051827!5m2!1sen!2sin";

export function ContactMap() {
  return (
    <section className="contact-map">
      <iframe
        src={MAP_SRC}
        title="Sharmasth Films location map"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    </section>
  );
}
