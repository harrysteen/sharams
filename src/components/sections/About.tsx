import Image, { type StaticImageData } from "next/image";
import icon1 from "@/assets/img/Icon-7.png";
import icon2 from "@/assets/img/Icon-2-1.png";
import icon3 from "@/assets/img/Icon-3-1.png";
import icon4 from "@/assets/img/Icon-4-1.png";
import photo from "@/assets/img/young-guy-enjoying-taking-photos-3UJ8HB8.png";

const CARDS: { cls: string; icon: StaticImageData; title: string; text: string }[] = [
  {
    cls: "c1",
    icon: icon1,
    title: "Directing Impactful Narratives",
    text: "With a unique perspective and mastery of storytelling, we shape narratives through visuals, timing, and emotion—crafting films that go beyond entertainment to leave a meaningful impact.",
  },
  {
    cls: "c2",
    icon: icon2,
    title: "Cinematic Visual Aesthetics",
    text: "At Sharmasth Films, every frame is more than just a visual — it’s a carefully crafted piece of art. We design each shot to feel immersive, visually stunning, and true to the story’s essence, ensuring that every scene leaves a lasting impression.",
  },
  {
    cls: "c3 is-red",
    icon: icon3,
    title: "Signature Post Production",
    text: "Where frames are more than visuals — they carry soul, depth, and the power to move hearts.",
  },
  {
    cls: "c4",
    icon: icon4,
    title: "Global Cinematic Alliance",
    text: "Collaborates with visionary creators, diverse talents, and global storytellers, linking platforms and audiences worldwide.",
  },
];

export function About() {
  return (
    <section className="about">
      <div className="container">
        <div className="about-head">
          <h2 className="h-80">Framing Moments, Inspiring Generations</h2>
        </div>

        <div className="about-body">
          <p className="about-text">
            sharmasthfilms is a creative film and video production studio based on the belief that every story
            deserves to be told with power, passion, and precision. Whether it’s a commercial, documentary, or
            branded content — we craft visuals that resonate.
          </p>

          <div className="about-cards">
            {CARDS.map((c) => (
              <article key={c.title} className={`feat-card ${c.cls}`}>
                <div className="feat-icon">
                  <Image src={c.icon} alt="" sizes="60px" />
                </div>
                <div className="feat-body">
                  <h4>{c.title}</h4>
                  <p>{c.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
      <Image className="about-photo" src={photo} alt="Photographer holding a camera" sizes="40vw" />
    </section>
  );
}
