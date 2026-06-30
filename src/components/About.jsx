import { about, profile } from "../data/content";
import Section from "./Section";

export default function About() {
  return (
    <Section id="about" title={about.heading} eyebrow="01.">
      <div className="about">
        <div className="about__text">
          {about.paragraphs.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}

          <ul className="about__stats">
            {about.highlights.map((item) => (
              <li key={item.label}>
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="about__avatar" aria-hidden="true">
          <div className="about__avatar-frame">{profile.avatarInitials}</div>
        </div>
      </div>
    </Section>
  );
}
