import { contact, socials } from "../data/content";
import Section from "./Section";
import SocialLinks from "./SocialLinks";

export default function Contact() {
  return (
    <Section id="contact" title={contact.heading} eyebrow="04.">
      <div className="contact">
        <p className="contact__blurb">{contact.blurb}</p>
        {contact.email && (
          <a href={`mailto:${contact.email}`} className="btn btn--primary contact__cta">
            Say Hello
          </a>
        )}
        <SocialLinks socials={socials} className="contact__socials" />
      </div>
    </Section>
  );
}
